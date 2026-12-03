package model;

import java.util.ArrayList;
import java.util.List;

public class Hotel {
    private String id;
    private String name;
    private String city;
    private String location;
    private int pricePerNight;
    private double rating;
    private String contactNumber;
    private List<String> facilities;
    private String imageUrl;
    private String description;
    private HotelSafetyInfo safetyInfo = new HotelSafetyInfo(false, false, false, false, false, false);

    public Hotel(String id, String name, String city, String location, int pricePerNight,
                 double rating, String contactNumber, List<String> facilities,
                 String imageUrl, String description) {
        this.id = id;
        this.name = name;
        this.city = city;
        this.location = location;
        this.pricePerNight = pricePerNight;
        this.rating = rating;
        this.contactNumber = contactNumber;
        this.facilities = new ArrayList<>(facilities);
        this.imageUrl = imageUrl;
        this.description = description;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public int getPricePerNight() {
        return pricePerNight;
    }

    public void setPricePerNight(int pricePerNight) {
        this.pricePerNight = pricePerNight;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public List<String> getFacilities() {
        return new ArrayList<>(facilities);
    }

    public void setFacilities(List<String> facilities) {
        this.facilities = new ArrayList<>(facilities);
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getHotelType() {
        int price = getPricePerNight();
        if (price <= 1500) {
            return "Budget stay";
        }
        if (price <= 3000) {
            return "Affordable stay";
        }
        if (price <= 6000) {
            return "Mid-range stay";
        }
        if (price <= 12000) {
            return "Premium stay";
        }
        return "Luxury stay";
    }

    public HotelSafetyInfo getSafetyInfo() {
        return safetyInfo;
    }

    public void setSafetyInfo(HotelSafetyInfo safetyInfo) {
        if (safetyInfo == null) {
            throw new IllegalArgumentException("Safety information cannot be null.");
        }
        this.safetyInfo = safetyInfo;
    }
}
