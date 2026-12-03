package service;

import database.HotelRepository;
import model.Booking;
import model.BookingQuote;
import model.Hotel;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.UUID;
import java.util.regex.Pattern;

public class BookingService {
    private static final Pattern PHONE_PATTERN = Pattern.compile("^\\+?[0-9][0-9 ()-]{6,19}$");
    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    private final HotelRepository hotelRepository;
    private final CancellationPolicy cancellationPolicy;
    private final List<Booking> bookings = new ArrayList<>();

    public BookingService(HotelRepository hotelRepository) {
        this(hotelRepository, new CancellationPolicy(7, 0.20));
    }

    public BookingService(HotelRepository hotelRepository, CancellationPolicy cancellationPolicy) {
        this.hotelRepository = hotelRepository;
        this.cancellationPolicy = cancellationPolicy;
    }

    public synchronized BookingQuote quote(String hotelId, String checkIn, String checkOut,
                                           int guests, int rooms) {
        Hotel hotel = getHotel(hotelId);
        validateOccupancy(guests, rooms);
        LocalDate[] dates = validateDates(checkIn, checkOut);
        int nights = Math.toIntExact(ChronoUnit.DAYS.between(dates[0], dates[1]));
        double total = (double) hotel.getPricePerNight() * nights * rooms;
        return new BookingQuote(hotel.getName(), nights, rooms, guests,
                hotel.getPricePerNight(), total, cancellationPolicy.getDescription());
    }

    public synchronized Booking createBooking(String hotelId, String guestName, String phoneNumber,
                                              String email, String checkIn, String checkOut,
                                              int guests, int rooms) {
        Hotel hotel = getHotel(hotelId);
        String cleanName = guestName == null ? "" : guestName.trim();
        String cleanPhone = phoneNumber == null ? "" : phoneNumber.trim();
        String cleanEmail = email == null ? "" : email.trim();

        if (cleanName.length() < 2 || cleanName.length() > 80) {
            throw new IllegalArgumentException("Enter a guest name between 2 and 80 characters.");
        }
        if (!PHONE_PATTERN.matcher(cleanPhone).matches()) {
            throw new IllegalArgumentException("Enter a valid phone number with 7 to 15 digits.");
        }
        long phoneDigits = cleanPhone.chars().filter(Character::isDigit).count();
        if (phoneDigits < 7 || phoneDigits > 15) {
            throw new IllegalArgumentException("Enter a valid phone number with 7 to 15 digits.");
        }
        if (!cleanEmail.isEmpty() && !EMAIL_PATTERN.matcher(cleanEmail).matches()) {
            throw new IllegalArgumentException("Enter a valid email address or leave it blank.");
        }
        BookingQuote quote = quote(hotelId, checkIn, checkOut, guests, rooms);
        String bookingId = "BK-" + UUID.randomUUID().toString().toUpperCase(Locale.ROOT);
        Booking booking = new Booking(bookingId, hotel.getId(), hotel.getName(),
                cleanName, cleanPhone, cleanEmail, checkIn.trim(), checkOut.trim(),
                guests, rooms, quote.getTotalAmount());
        bookings.add(booking);
        return booking;
    }

    public synchronized List<Booking> findAll() {
        return new ArrayList<>(bookings);
    }

    public synchronized Optional<Booking> findById(String bookingId) {
        return bookings.stream().filter(booking -> booking.getBookingId().equals(bookingId)).findFirst();
    }

    public synchronized double cancellationCharge(String bookingId) {
        Booking booking = getBooking(bookingId);
        if ("CANCELLED".equals(booking.getStatus())) {
            throw new IllegalArgumentException("This booking has already been cancelled.");
        }
        LocalDate checkIn = LocalDate.parse(booking.getCheckIn());
        if (checkIn.isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("A booking after its check-in date cannot be cancelled here.");
        }
        return cancellationPolicy.calculateCharge(checkIn, booking.getTotalAmount(), LocalDate.now());
    }

    public synchronized Booking cancel(String bookingId) {
        Booking booking = getBooking(bookingId);
        booking.cancel(cancellationCharge(bookingId));
        return booking;
    }

    public CancellationPolicy getCancellationPolicy() {
        return cancellationPolicy;
    }

    private Hotel getHotel(String hotelId) {
        if (hotelId == null || hotelId.trim().isEmpty()) {
            throw new IllegalArgumentException("Select a hotel first.");
        }
        return hotelRepository.findById(hotelId.trim())
                .orElseThrow(() -> new IllegalArgumentException("The selected hotel was not found."));
    }

    private Booking getBooking(String bookingId) {
        if (bookingId == null || bookingId.trim().isEmpty()) {
            throw new IllegalArgumentException("Booking ID is required.");
        }
        return findById(bookingId.trim())
                .orElseThrow(() -> new IllegalArgumentException("Booking not found."));
    }

    private void validateOccupancy(int guests, int rooms) {
        if (guests < 1 || guests > 12) {
            throw new IllegalArgumentException("Guest count must be between 1 and 12.");
        }
        if (rooms < 1 || rooms > 5) {
            throw new IllegalArgumentException("Room count must be between 1 and 5.");
        }
        if (guests < rooms) {
            throw new IllegalArgumentException("Guest count must be at least the room count.");
        }
    }

    private LocalDate[] validateDates(String checkIn, String checkOut) {
        LocalDate arrival;
        LocalDate departure;
        try {
            arrival = LocalDate.parse(checkIn == null ? "" : checkIn.trim());
            departure = LocalDate.parse(checkOut == null ? "" : checkOut.trim());
        } catch (DateTimeParseException exception) {
            throw new IllegalArgumentException("Enter valid check-in and check-out dates.");
        }
        if (!arrival.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Check-in must be a future date.");
        }
        if (!departure.isAfter(arrival)) {
            throw new IllegalArgumentException("Check-out must be after check-in.");
        }
        if (ChronoUnit.DAYS.between(arrival, departure) > 30) {
            throw new IllegalArgumentException("A demo booking can be up to 30 nights.");
        }
        return new LocalDate[]{arrival, departure};
    }
}
