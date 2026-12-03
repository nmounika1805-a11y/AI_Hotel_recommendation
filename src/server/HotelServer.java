package server;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import database.HotelRepository;
import model.Booking;
import model.BookingQuote;
import model.ChatResponse;
import model.Hotel;
import model.Recommendation;
import service.BookingService;
import service.ChatbotService;
import service.RecommendationEngine;
import service.WeightedRecommendationEngine;

import java.io.IOException;
import java.net.BindException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class HotelServer {
    private static final int DEFAULT_PORT = 8080;
    private static final int MAX_REQUEST_BYTES = 16_384;

    private final HotelRepository hotelRepository = new HotelRepository();
    private final RecommendationEngine recommendationEngine = new WeightedRecommendationEngine();
    private final BookingService bookingService = new BookingService(hotelRepository);
    private final ChatbotService chatbotService =
            new ChatbotService(hotelRepository, recommendationEngine);
    private final Path frontendRoot = Paths.get("frontend").toAbsolutePath().normalize();

    public static void main(String[] args) throws IOException {
        new HotelServer().start(readPort());
    }

    private static int readPort() throws IOException {
        String configuredPort = System.getenv("PORT");
        if (configuredPort == null || configuredPort.trim().isEmpty()) {
            return DEFAULT_PORT;
        }
        try {
            int port = Integer.parseInt(configuredPort.trim());
            if (port < 1 || port > 65535) {
                throw new NumberFormatException("Port is outside the valid range.");
            }
            return port;
        } catch (NumberFormatException exception) {
            throw new IOException("PORT must be a whole number from 1 to 65535.", exception);
        }
    }

    private void start(int port) throws IOException {
        ExecutorService executor = Executors.newFixedThreadPool(8);
        HttpServer server;
        try {
            server = createServer(port, executor);
            server.start();
        } catch (IOException exception) {
            executor.shutdownNow();
            if (exception instanceof BindException) {
                throw new IOException("Could not start the hotel server on port " + port
                        + ". The port may already be in use; stop the other server or free port "
                        + port + " and try again.", exception);
            }
            throw new IOException("Could not start the hotel server on port " + port + ".",
                    exception);
        }

        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            server.stop(0);
            executor.shutdownNow();
        }));
        System.out.println("AI-Based Hotel Recommendation System is listening on 0.0.0.0:"
                + port + ". Local URL: http://localhost:" + port + "/");
        System.out.println("Rule-based recommendations use location, budget, facilities, and rating.");
        System.out.println("Sample hotels and pre-bookings are stored in memory and reset on restart.");
    }

    private HttpServer createServer(int port, ExecutorService executor) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress("0.0.0.0", port), 0);
        server.createContext("/", this::handleRequest);
        server.setExecutor(executor);
        return server;
    }

    private void handleRequest(HttpExchange exchange) throws IOException {
        try {
            String path = exchange.getRequestURI().getPath();
            if (path.startsWith("/api/")) {
                handleApi(exchange, path);
            } else {
                serveFrontend(exchange, path);
            }
        } catch (IllegalArgumentException exception) {
            sendJson(exchange, 400, errorJson(exception.getMessage()));
        } finally {
            exchange.close();
        }
    }

    private void handleApi(HttpExchange exchange, String path) throws IOException {
        String method = exchange.getRequestMethod();
        if ("GET".equals(method) && "/api/hotels".equals(path)) {
            Map<String, String> query = parseParameters(exchange.getRequestURI().getRawQuery());
            sendJson(exchange, 200, recommendationsJson(query, true));
            return;
        }
        if ("GET".equals(method) && "/api/hotels/nearby".equals(path)) {
            Map<String, String> query = parseParameters(exchange.getRequestURI().getRawQuery());
            // Nearby mode intentionally ignores budget and facility preferences.
            sendJson(exchange, 200, recommendationsJson(query, false));
            return;
        }
        if ("GET".equals(method) && path.startsWith("/api/hotels/")) {
            String id = path.substring("/api/hotels/".length());
            Optional<Hotel> hotel = hotelRepository.findById(id);
            if (hotel.isPresent()) {
                Recommendation detail = new Recommendation(hotel.get(), 0);
                sendJson(exchange, 200, recommendationJson(detail));
            } else {
                sendJson(exchange, 404, errorJson("Hotel not found."));
            }
            return;
        }
        if ("GET".equals(method) && "/api/bookings".equals(path)) {
            List<String> bookings = new ArrayList<>();
            for (Booking booking : bookingService.findAll()) {
                bookings.add(bookingJson(booking));
            }
            sendJson(exchange, 200, "{\"bookings\":[" + String.join(",", bookings)
                    + "],\"count\":" + bookings.size() + "}");
            return;
        }
        if ("GET".equals(method) && path.startsWith("/api/bookings/")) {
            String bookingPath = path.substring("/api/bookings/".length());
            if (bookingPath.endsWith("/cancellation-quote")) {
                String bookingId = bookingPath.substring(0,
                        bookingPath.length() - "/cancellation-quote".length());
                double charge = bookingService.cancellationCharge(bookingId);
                sendJson(exchange, 200, cancellationQuoteJson(charge));
                return;
            }
            Optional<Booking> booking = bookingService.findById(bookingPath);
            if (booking.isPresent()) {
                sendJson(exchange, 200, bookingJson(booking.get()));
            } else {
                sendJson(exchange, 404, errorJson("Booking not found."));
            }
            return;
        }
        if ("POST".equals(method) && "/api/bookings/quote".equals(path)) {
            Map<String, String> form = readForm(exchange);
            BookingQuote quote = bookingService.quote(form.get("hotelId"), form.get("checkIn"),
                    form.get("checkOut"), parseInteger(form.get("guests"), "Guest count"),
                    parseInteger(form.get("rooms"), "Room count"));
            sendJson(exchange, 200, bookingQuoteJson(quote));
            return;
        }
        if ("POST".equals(method) && "/api/chat".equals(path)) {
            Map<String, String> form = readForm(exchange);
            String chatBudget = form.getOrDefault("budget", "").trim();
            int budget = chatBudget.isEmpty() ? 0 : parseInteger(chatBudget, "Maximum budget");
            if (budget < 0) {
                throw new IllegalArgumentException("Maximum budget cannot be negative.");
            }
            Set<String> facilities = new HashSet<>();
            addFacilityIfSelected(form, facilities, "wifi", "Wi-Fi");
            addFacilityIfSelected(form, facilities, "pool", "Swimming pool");
            addFacilityIfSelected(form, facilities, "breakfast", "Free breakfast");
            addFacilityIfSelected(form, facilities, "parking", "Parking");
            ChatResponse response = chatbotService.respond(form.get("message"),
                    form.getOrDefault("city", ""), budget, facilities,
                    Boolean.parseBoolean(form.getOrDefault("womenFriendly", "false")));
            List<String> hotels = new ArrayList<>();
            for (Recommendation recommendation : response.getRecommendations()) {
                hotels.add(recommendationJson(recommendation));
            }
            sendJson(exchange, 200, "{\"message\":\"" + jsonEscape(response.getMessage())
                    + "\",\"hotels\":[" + String.join(",", hotels) + "]}");
            return;
        }
        if ("POST".equals(method) && "/api/bookings".equals(path)) {
            Map<String, String> form = readForm(exchange);
            int guests = parseInteger(form.get("guests"), "Guest count");
            int rooms = parseInteger(form.get("rooms"), "Room count");
            Booking booking = bookingService.createBooking(form.get("hotelId"),
                    form.get("guestName"), form.get("phoneNumber"), form.get("email"),
                    form.get("checkIn"), form.get("checkOut"), guests, rooms);
            sendJson(exchange, 201, bookingJson(booking));
            return;
        }
        if ("POST".equals(method) && path.startsWith("/api/bookings/")
                && path.endsWith("/cancel")) {
            String bookingId = path.substring("/api/bookings/".length(),
                    path.length() - "/cancel".length());
            Booking booking = bookingService.cancel(bookingId);
            sendJson(exchange, 200, bookingJson(booking));
            return;
        }
        if (path.startsWith("/api/")) {
            sendJson(exchange, 404, errorJson("API endpoint not found."));
            return;
        }
        exchange.getResponseHeaders().set("Allow", "GET, POST");
        sendJson(exchange, 405, errorJson("This method is not supported."));
    }

    private String recommendationsJson(Map<String, String> query, boolean applyBudgetFilter) {
        String city = query.getOrDefault("city", "").trim();
        int budget = applyBudgetFilter && query.containsKey("budget")
                ? parseInteger(query.get("budget"), "Maximum budget") : 0;
        if (budget < 0) {
            throw new IllegalArgumentException("Maximum budget cannot be negative.");
        }
        Set<String> requiredFacilities = new HashSet<>();
        if (applyBudgetFilter) {
            addFacilityIfSelected(query, requiredFacilities, "wifi", "Wi-Fi");
            addFacilityIfSelected(query, requiredFacilities, "pool", "Swimming pool");
            addFacilityIfSelected(query, requiredFacilities, "breakfast", "Free breakfast");
            addFacilityIfSelected(query, requiredFacilities, "parking", "Parking");
        }

        List<Recommendation> recommendations = recommendationEngine.recommend(
                hotelRepository.findAll(), city, budget, requiredFacilities, applyBudgetFilter);
        if (applyBudgetFilter && Boolean.parseBoolean(query.getOrDefault("womenFriendly", "false"))) {
            recommendations.removeIf(item -> !item.getHotel().getSafetyInfo().isWomenFriendlyDemoMatch());
        }
        List<String> hotels = new ArrayList<>();
        for (Recommendation recommendation : recommendations) {
            hotels.add(recommendationJson(recommendation));
        }
        return "{\"hotels\":[" + String.join(",", hotels) + "],\"count\":" + hotels.size() + "}";
    }

    private void addFacilityIfSelected(Map<String, String> query, Set<String> facilities,
                                       String parameter, String facility) {
        if (Boolean.parseBoolean(query.getOrDefault(parameter, "false"))) {
            facilities.add(facility);
        }
    }

    private String recommendationJson(Recommendation recommendation) {
        Hotel hotel = recommendation.getHotel();
        List<String> facilities = new ArrayList<>();
        for (String facility : hotel.getFacilities()) {
            facilities.add("\"" + jsonEscape(facility) + "\"");
        }
        return "{\"id\":\"" + jsonEscape(hotel.getId())
                + "\",\"name\":\"" + jsonEscape(hotel.getName())
                + "\",\"city\":\"" + jsonEscape(hotel.getCity())
                + "\",\"location\":\"" + jsonEscape(hotel.getLocation())
                + "\",\"pricePerNight\":" + hotel.getPricePerNight()
                + ",\"rating\":" + hotel.getRating()
                + ",\"contactNumber\":\"" + jsonEscape(hotel.getContactNumber())
                + "\",\"facilities\":[" + String.join(",", facilities)
                + "],\"imageUrl\":\"" + jsonEscape(hotel.getImageUrl())
                + "\",\"description\":\"" + jsonEscape(hotel.getDescription())
                + "\",\"hotelType\":\"" + jsonEscape(hotel.getHotelType())
                + "\",\"safetyInfo\":" + safetyInfoJson(hotel)
                + ",\"matchingPercentage\":" + recommendation.getMatchingPercentage() + "}";
    }

    private String bookingJson(Booking booking) {
        return "{\"bookingId\":\"" + jsonEscape(booking.getBookingId())
                + "\",\"hotelId\":\"" + jsonEscape(booking.getHotelId())
                + "\",\"hotelName\":\"" + jsonEscape(booking.getHotelName())
                + "\",\"guestName\":\"" + jsonEscape(booking.getGuestName())
                + "\",\"phoneNumber\":\"" + jsonEscape(booking.getPhoneNumber())
                + "\",\"email\":\"" + jsonEscape(booking.getEmail())
                + "\",\"checkIn\":\"" + jsonEscape(booking.getCheckIn())
                + "\",\"checkOut\":\"" + jsonEscape(booking.getCheckOut())
                + "\",\"guests\":" + booking.getGuests()
                + ",\"rooms\":" + booking.getRooms()
                + ",\"totalAmount\":" + booking.getTotalAmount()
                + ",\"status\":\"" + jsonEscape(booking.getStatus())
                + "\",\"cancellationCharge\":" + booking.getCancellationCharge()
                + ",\"message\":\"Demo booking recorded only. No real hotel reservation or payment.\"}";
    }

    private String safetyInfoJson(Hotel hotel) {
        List<String> features = new ArrayList<>();
        for (Map.Entry<String, Boolean> feature : hotel.getSafetyInfo().getFeatures().entrySet()) {
            features.add("{\"name\":\"" + jsonEscape(feature.getKey())
                    + "\",\"listed\":" + feature.getValue() + "}");
        }
        return "{\"features\":[" + String.join(",", features)
                + "],\"listedFeatureCount\":" + hotel.getSafetyInfo().getListedFeatureCount()
                + ",\"womenFriendlyDemoMatch\":" + hotel.getSafetyInfo().isWomenFriendlyDemoMatch()
                + ",\"notice\":\"" + jsonEscape(hotel.getSafetyInfo().getNotice()) + "\"}";
    }

    private String bookingQuoteJson(BookingQuote quote) {
        return "{\"hotelName\":\"" + jsonEscape(quote.getHotelName())
                + "\",\"nights\":" + quote.getNights()
                + ",\"rooms\":" + quote.getRooms()
                + ",\"guests\":" + quote.getGuests()
                + ",\"pricePerNight\":" + quote.getPricePerNight()
                + ",\"totalAmount\":" + quote.getTotalAmount()
                + ",\"cancellationPolicy\":\"" + jsonEscape(quote.getCancellationPolicy())
                + "\",\"notice\":\"Demonstration estimate only. No real reservation or payment.\"}";
    }

    private String cancellationQuoteJson(double charge) {
        return "{\"cancellationCharge\":" + charge
                + ",\"policy\":\"" + jsonEscape(bookingService.getCancellationPolicy().getDescription())
                + "\",\"notice\":\"This demo does not process a real cancellation or refund.\"}";
    }

    private Map<String, String> readForm(HttpExchange exchange) throws IOException {
        byte[] body = exchange.getRequestBody().readNBytes(MAX_REQUEST_BYTES + 1);
        if (body.length > MAX_REQUEST_BYTES) {
            throw new IllegalArgumentException("Booking request is too large.");
        }
        return parseParameters(new String(body, StandardCharsets.UTF_8));
    }

    private Map<String, String> parseParameters(String encodedParameters) {
        Map<String, String> parameters = new HashMap<>();
        if (encodedParameters == null || encodedParameters.isEmpty()) {
            return parameters;
        }
        for (String pair : encodedParameters.split("&")) {
            if (pair.isEmpty()) {
                continue;
            }
            int separator = pair.indexOf('=');
            String key = separator < 0 ? pair : pair.substring(0, separator);
            String value = separator < 0 ? "" : pair.substring(separator + 1);
            parameters.put(decode(key), decode(value));
        }
        return parameters;
    }

    private String decode(String value) {
        return URLDecoder.decode(value, StandardCharsets.UTF_8);
    }

    private int parseInteger(String value, String fieldName) {
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException exception) {
            throw new IllegalArgumentException(fieldName + " must be a whole number.");
        }
    }

    private void serveFrontend(HttpExchange exchange, String requestPath) throws IOException {
        if (!"GET".equals(exchange.getRequestMethod())) {
            exchange.getResponseHeaders().set("Allow", "GET");
            sendJson(exchange, 405, errorJson("This method is not supported."));
            return;
        }

        String relativePath = "/".equals(requestPath) ? "index.html" : requestPath.substring(1);
        Path file = frontendRoot.resolve(relativePath).normalize();
        if (!file.startsWith(frontendRoot) || !Files.isRegularFile(file)) {
            sendJson(exchange, 404, errorJson("Page not found."));
            return;
        }
        String contentType = contentTypeFor(file);
        byte[] content = Files.readAllBytes(file);
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.getResponseHeaders().set("X-Content-Type-Options", "nosniff");
        exchange.sendResponseHeaders(200, content.length);
        exchange.getResponseBody().write(content);
    }

    private String contentTypeFor(Path file) {
        String name = file.getFileName().toString().toLowerCase(Locale.ROOT);
        if (name.endsWith(".html")) {
            return "text/html; charset=utf-8";
        }
        if (name.endsWith(".css")) {
            return "text/css; charset=utf-8";
        }
        if (name.endsWith(".js")) {
            return "text/javascript; charset=utf-8";
        }
        if (name.endsWith(".svg")) {
            return "image/svg+xml";
        }
        if (name.endsWith(".png")) {
            return "image/png";
        }
        if (name.endsWith(".jpg") || name.endsWith(".jpeg")) {
            return "image/jpeg";
        }
        if (name.endsWith(".gif")) {
            return "image/gif";
        }
        if (name.endsWith(".webp")) {
            return "image/webp";
        }
        if (name.endsWith(".avif")) {
            return "image/avif";
        }
        if (name.endsWith(".bmp")) {
            return "image/bmp";
        }
        if (name.endsWith(".ico")) {
            return "image/x-icon";
        }
        if (name.endsWith(".woff2")) {
            return "font/woff2";
        }
        if (name.endsWith(".woff")) {
            return "font/woff";
        }
        if (name.endsWith(".ttf")) {
            return "font/ttf";
        }
        if (name.endsWith(".otf")) {
            return "font/otf";
        }
        return "application/octet-stream";
    }

    private String errorJson(String message) {
        return "{\"error\":\"" + jsonEscape(message == null ? "Request could not be completed." : message)
                + "\"}";
    }

    private String jsonEscape(String value) {
        StringBuilder escaped = new StringBuilder();
        for (int index = 0; index < value.length(); index++) {
            char character = value.charAt(index);
            switch (character) {
                case '"':
                    escaped.append("\\\"");
                    break;
                case '\\':
                    escaped.append("\\\\");
                    break;
                case '\b':
                    escaped.append("\\b");
                    break;
                case '\f':
                    escaped.append("\\f");
                    break;
                case '\n':
                    escaped.append("\\n");
                    break;
                case '\r':
                    escaped.append("\\r");
                    break;
                case '\t':
                    escaped.append("\\t");
                    break;
                default:
                    if (character < 0x20) {
                        escaped.append(String.format(Locale.ROOT, "\\u%04x", (int) character));
                    } else {
                        escaped.append(character);
                    }
            }
        }
        return escaped.toString();
    }

    private void sendJson(HttpExchange exchange, int statusCode, String response) throws IOException {
        byte[] body = response.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
        exchange.getResponseHeaders().set("X-Content-Type-Options", "nosniff");
        exchange.sendResponseHeaders(statusCode, body.length);
        exchange.getResponseBody().write(body);
    }
}
