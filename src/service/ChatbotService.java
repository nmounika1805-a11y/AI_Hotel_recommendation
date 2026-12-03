package service;

import database.HotelRepository;
import model.ChatResponse;
import model.Hotel;
import model.Recommendation;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class ChatbotService {
    private static final String[][] CITY_ALIASES = {
            {"Bengaluru", "Bangalore"},
            {"Mysuru", "Mysore"},
            {"Goa"},
            {"Hyderabad"},
            {"Chennai"},
            {"Mumbai"},
            {"Delhi", "New Delhi"},
            {"Kochi", "Cochin"},
            {"Pune"},
            {"Jaipur"},
            {"Ooty", "Udhagamandalam"},
            {"Manali"},
            {"Coorg", "Kodagu"},
            {"Mangaluru", "Mangalore"},
            {"Visakhapatnam", "Vizag"}
    };
    private static final Pattern BUDGET_CUE = Pattern.compile(
            "\\b(?:under|below|less than|within|up to|upto|maximum|max|budget(?: of)?|at most)\\b");
    private static final Pattern DIGIT_BUDGET = Pattern.compile(
            "(?i)(\\d[\\d,]*)(?:\\s*(k|thousand))?\\b");

    private final HotelRepository hotelRepository;
    private final RecommendationEngine recommendationEngine;

    public ChatbotService(HotelRepository hotelRepository,
                          RecommendationEngine recommendationEngine) {
        this.hotelRepository = hotelRepository;
        this.recommendationEngine = recommendationEngine;
    }

    public ChatResponse respond(String message, String currentCity, int currentBudget,
                                Set<String> currentFacilities, boolean preferWomenFriendly) {
        String text = message == null ? "" : message.trim();
        if (text.isEmpty() || text.length() > 500) {
            throw new IllegalArgumentException("Enter a message between 1 and 500 characters.");
        }
        String normalized = text.toLowerCase(Locale.ROOT);

        if (containsAny(normalized, "cancel", "cancellation", "refund")) {
            return reply("Bookings and cancellation are demo-only. Use My bookings to review "
                    + "booking details and request cancellation; no real reservation, charge or refund "
                    + "is processed.", new ArrayList<>());
        }
        if (containsAny(normalized, "book", "booking", "reserve", "reservation")) {
            return reply("Choose Pre-book on a hotel card to enter guest details, dates, guests and rooms. "
                    + "Review the estimate and cancellation policy before confirming. This is a demo request "
                    + "only; it does not reserve a real room or take payment.", new ArrayList<>());
        }
        boolean womenFriendlySearch = normalized.contains("women-friendly")
                || normalized.contains("women friendly") || normalized.contains("female-friendly");
        if (containsAny(normalized, "safety", "emergency")
                || (!womenFriendlySearch && containsAny(normalized, "women", "woman"))) {
            return reply("Use the optional women-friendly demo preference to rank sample listings with more "
                    + "listed safety items. The listing details are illustrative, unverified and do not "
                    + "guarantee safety. In India, call 112 for emergencies or 181 for the Women Helpline; "
                    + "verify current local contacts.", new ArrayList<>());
        }
        if (normalized.equals("help") || containsAny(normalized, "what can you do", "how do i use",
                "how does this work", "voice assistant")) {
            return reply("I can find sample hotels by city, price, category and facilities, and explain "
                    + "booking or safety details. Try “Show all hotels in Bangalore irrespective of price” "
                    + "or “Find hotels in Bengaluru under 3000.” I use rules and sample data, not a trained AI model.",
                    new ArrayList<>());
        }

        if (containsAny(normalized, "detail", "about", "contact", "phone", "facility", "facilities")) {
            for (Hotel hotel : hotelRepository.findAll()) {
                if (normalized.contains(hotel.getName().toLowerCase(Locale.ROOT))) {
                    return reply(hotel.getName() + " is in " + hotel.getLocation() + ", "
                            + hotel.getCity() + ". Demonstration price: ₹" + hotel.getPricePerNight()
                            + " per night. Rating: "
                            + String.format(Locale.ROOT, "%.1f", hotel.getRating()) + "/5. Facilities: "
                            + String.join(", ", hotel.getFacilities())
                            + ". Demo contact only (not verified): " + hotel.getContactNumber()
                            + ". Safety listing is illustrative and not independently verified. "
                            + hotel.getDescription(), new ArrayList<>());
                }
            }
        }

        String city = findCity(normalized);
        if (city.isEmpty()) {
            city = currentCity == null ? "" : currentCity.trim();
        }
        boolean noPriceLimit = isUnboundedPriceRequest(normalized);
        boolean allHotels = isAllHotelsRequest(normalized);
        int budget = noPriceLimit || (allHotels && !BUDGET_CUE.matcher(normalized).find())
                ? 0 : findBudget(normalized, currentBudget);

        Set<String> facilities = currentFacilities == null
                ? new HashSet<>() : new HashSet<>(currentFacilities);
        updateFacilityPreference(normalized, facilities, "Swimming pool",
                new String[]{"pool", "swimming"});
        updateFacilityPreference(normalized, facilities, "Wi-Fi",
                new String[]{"wi-fi", "wifi", "wireless"});
        updateFacilityPreference(normalized, facilities, "Free breakfast",
                new String[]{"breakfast"});
        updateFacilityPreference(normalized, facilities, "Parking",
                new String[]{"parking"});

        String category = findCategory(normalized);
        boolean womenFriendly = womenFriendlySearch || preferWomenFriendly;
        List<Recommendation> matches = recommendationEngine.recommend(
                hotelRepository.findAll(), city, budget, facilities, true);
        if (!category.isEmpty()) {
            String requestedCategory = category;
            matches.removeIf(item -> !item.getHotel().getHotelType().equals(requestedCategory));
        }
        if (womenFriendly) {
            matches.removeIf(item -> !item.getHotel().getSafetyInfo().isWomenFriendlyDemoMatch());
        }
        if (matches.isEmpty()) {
            String location = city.isEmpty() ? "the available cities" : city;
            return reply("I couldn't find sample hotels matching those filters in " + location
                    + ". Try a higher budget, another category, or fewer facility filters.", matches);
        }

        StringBuilder response = new StringBuilder("Found ")
                .append(matches.size()).append(" demonstration hotel")
                .append(matches.size() == 1 ? "" : "s");
        if (!city.isEmpty()) {
            response.append(" in ").append(city);
        }
        if (!category.isEmpty()) {
            response.append(" (").append(category.toLowerCase(Locale.ROOT)).append(")");
        }
        if (budget > 0) {
            response.append(" up to ₹").append(budget).append(" per night");
        } else if (noPriceLimit || allHotels) {
            response.append(" at all prices");
        }
        response.append(": ");
        for (int index = 0; index < matches.size(); index++) {
            if (index > 0) {
                response.append("; ");
            }
            Hotel hotel = matches.get(index).getHotel();
            response.append(hotel.getName()).append(" — ₹")
                    .append(hotel.getPricePerNight()).append("/night, rated ")
                    .append(String.format(Locale.ROOT, "%.1f", hotel.getRating())).append("/5");
        }
        response.append(". These are rule-based recommendations using illustrative sample data.");
        return reply(response.toString(), matches);
    }

    private void updateFacilityPreference(String text, Set<String> facilities,
                                          String facility, String[] keywords) {
        boolean excludesFacility = text.contains("without " + facility.toLowerCase(Locale.ROOT))
                || text.contains("no " + facility.toLowerCase(Locale.ROOT));
        if (facility.equals("Swimming pool")) {
            excludesFacility = containsAny(text, "without a pool", "without pool", "no pool");
        } else if (facility.equals("Wi-Fi")) {
            excludesFacility = containsAny(text, "without wifi", "without wi-fi", "no wifi", "no wi-fi");
        } else if (facility.equals("Free breakfast")) {
            excludesFacility = containsAny(text, "without breakfast", "no breakfast");
        } else if (facility.equals("Parking")) {
            excludesFacility = containsAny(text, "without parking", "no parking");
        }

        boolean requestsFacility = false;
        for (String keyword : keywords) {
            requestsFacility |= text.contains(keyword);
        }
        if (excludesFacility) {
            facilities.remove(facility);
        } else if (requestsFacility) {
            facilities.add(facility);
        }
    }

    private String findCategory(String text) {
        if (containsAny(text, "luxury", "luxurious", "high-end", "high end")) {
            return "Luxury stay";
        }
        if (containsAny(text, "premium", "upscale")) {
            return "Premium stay";
        }
        if (containsAny(text, "mid-range", "mid range", "midrange")) {
            return "Mid-range stay";
        }
        if (containsAny(text, "affordable", "moderately priced")) {
            return "Affordable stay";
        }
        if (containsAny(text, "budget hotels", "budget hotel", "cheap hotels", "cheap hotel",
                "low-cost hotels", "low cost hotels")) {
            return "Budget stay";
        }
        return "";
    }

    private boolean isUnboundedPriceRequest(String text) {
        return containsAny(text, "irrespective of price", "regardless of price", "any price",
                "at any price", "price does not matter", "price doesn't matter", "no budget",
                "without a budget", "all price ranges", "every price range");
    }

    private boolean isAllHotelsRequest(String text) {
        return text.matches(".*\\b(all hotels?|all stays|all properties|every hotel|every stay)\\b.*");
    }

    private int findBudget(String text, int fallback) {
        Matcher cue = BUDGET_CUE.matcher(text);
        if (!cue.find()) {
            return fallback;
        }
        String tail = text.substring(cue.end());
        Matcher digits = DIGIT_BUDGET.matcher(tail);
        if (digits.find()) {
            try {
                int amount = Integer.parseInt(digits.group(1).replace(",", ""));
                String unit = digits.group(2);
                return unit == null ? amount : Math.multiplyExact(amount, 1000);
            } catch (NumberFormatException | ArithmeticException exception) {
                return fallback;
            }
        }
        int spokenAmount = parseSpokenAmount(tail);
        return spokenAmount > 0 ? spokenAmount : fallback;
    }

    private int parseSpokenAmount(String phrase) {
        int total = 0;
        int current = 0;
        boolean foundNumber = false;
        for (String word : phrase.toLowerCase(Locale.ROOT).split("[^a-z]+")) {
            int value = numberWordValue(word);
            if (value >= 0) {
                current += value;
                foundNumber = true;
            } else if ("hundred".equals(word)) {
                current = Math.max(1, current) * 100;
                foundNumber = true;
            } else if ("thousand".equals(word)) {
                total += Math.max(1, current) * 1000;
                current = 0;
                foundNumber = true;
            } else if (foundNumber) {
                break;
            }
        }
        return total + current;
    }

    private int numberWordValue(String word) {
        switch (word) {
            case "zero": return 0;
            case "one": return 1;
            case "two": return 2;
            case "three": return 3;
            case "four": return 4;
            case "five": return 5;
            case "six": return 6;
            case "seven": return 7;
            case "eight": return 8;
            case "nine": return 9;
            case "ten": return 10;
            case "eleven": return 11;
            case "twelve": return 12;
            case "thirteen": return 13;
            case "fourteen": return 14;
            case "fifteen": return 15;
            case "sixteen": return 16;
            case "seventeen": return 17;
            case "eighteen": return 18;
            case "nineteen": return 19;
            case "twenty": return 20;
            case "thirty": return 30;
            case "forty": return 40;
            case "fifty": return 50;
            case "sixty": return 60;
            case "seventy": return 70;
            case "eighty": return 80;
            case "ninety": return 90;
            default: return -1;
        }
    }

    private String findCity(String text) {
        for (String[] aliases : CITY_ALIASES) {
            for (String alias : aliases) {
                if (Pattern.compile("\\b" + Pattern.quote(alias.toLowerCase(Locale.ROOT)) + "\\b")
                        .matcher(text).find()) {
                    return aliases[0];
                }
            }
        }
        return "";
    }

    private boolean containsAny(String text, String... words) {
        for (String word : words) {
            if (text.contains(word)) {
                return true;
            }
        }
        return false;
    }

    private ChatResponse reply(String message, List<Recommendation> recommendations) {
        return new ChatResponse(message, recommendations);
    }
}
