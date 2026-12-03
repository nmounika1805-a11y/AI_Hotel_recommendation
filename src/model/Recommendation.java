package model;

public class Recommendation {
    private final Hotel hotel;
    private final double matchingPercentage;

    public Recommendation(Hotel hotel, double matchingPercentage) {
        this.hotel = hotel;
        this.matchingPercentage = matchingPercentage;
    }

    public Hotel getHotel() {
        return hotel;
    }

    public double getMatchingPercentage() {
        return matchingPercentage;
    }
}
