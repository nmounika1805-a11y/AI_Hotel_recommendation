package model;

import java.util.List;

public class BudgetHotel extends Hotel {
    public BudgetHotel(String id, String name, String city, String location, int pricePerNight,
                       double rating, String contactNumber, List<String> facilities,
                       String imageUrl, String description) {
        super(id, name, city, location, pricePerNight, rating, contactNumber,
                facilities, imageUrl, description);
    }

    @Override
    public String getHotelType() {
        return super.getHotelType();
    }
}
