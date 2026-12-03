package model;

public class BookingQuote {
    private final String hotelName;
    private final int nights;
    private final int rooms;
    private final int guests;
    private final int pricePerNight;
    private final double totalAmount;
    private final String cancellationPolicy;

    public BookingQuote(String hotelName, int nights, int rooms, int guests,
                        int pricePerNight, double totalAmount, String cancellationPolicy) {
        this.hotelName = hotelName;
        this.nights = nights;
        this.rooms = rooms;
        this.guests = guests;
        this.pricePerNight = pricePerNight;
        this.totalAmount = totalAmount;
        this.cancellationPolicy = cancellationPolicy;
    }

    public String getHotelName() {
        return hotelName;
    }

    public int getNights() {
        return nights;
    }

    public int getRooms() {
        return rooms;
    }

    public int getGuests() {
        return guests;
    }

    public int getPricePerNight() {
        return pricePerNight;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public String getCancellationPolicy() {
        return cancellationPolicy;
    }
}
