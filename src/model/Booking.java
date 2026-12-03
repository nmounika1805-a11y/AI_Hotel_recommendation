package model;

public class Booking {
    private final String bookingId;
    private final String hotelId;
    private final String hotelName;
    private final String guestName;
    private final String phoneNumber;
    private final String email;
    private final String checkIn;
    private final String checkOut;
    private final int guests;
    private final int rooms;
    private final double totalAmount;
    private String status;
    private double cancellationCharge;

    public Booking(String bookingId, String hotelId, String hotelName, String guestName,
                   String phoneNumber, String email, String checkIn, String checkOut,
                   int guests, int rooms, double totalAmount) {
        this.bookingId = bookingId;
        this.hotelId = hotelId;
        this.hotelName = hotelName;
        this.guestName = guestName;
        this.phoneNumber = phoneNumber;
        this.email = email;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
        this.guests = guests;
        this.rooms = rooms;
        this.totalAmount = totalAmount;
        this.status = "CONFIRMED (DEMO)";
    }

    public String getBookingId() {
        return bookingId;
    }

    public String getHotelId() {
        return hotelId;
    }

    public String getHotelName() {
        return hotelName;
    }

    public String getGuestName() {
        return guestName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getEmail() {
        return email;
    }

    public String getCheckIn() {
        return checkIn;
    }

    public String getCheckOut() {
        return checkOut;
    }

    public int getGuests() {
        return guests;
    }

    public int getRooms() {
        return rooms;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public String getStatus() {
        return status;
    }

    public double getCancellationCharge() {
        return cancellationCharge;
    }

    public void cancel(double charge) {
        if ("CANCELLED".equals(status)) {
            throw new IllegalStateException("This booking has already been cancelled.");
        }
        status = "CANCELLED";
        cancellationCharge = charge;
    }
}
