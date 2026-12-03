package service;

import model.Hotel;
import model.Recommendation;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

public class WeightedRecommendationEngine extends RecommendationEngine {
    // Each factor is scored from 0 to 1; these weights add up to a 100-point match.
    private static final double LOCATION_WEIGHT = 35.0;
    private static final double BUDGET_WEIGHT = 30.0;
    private static final double FACILITIES_WEIGHT = 25.0;
    private static final double RATING_WEIGHT = 10.0;

    @Override
    public List<Recommendation> recommend(List<Hotel> hotels, String city, int maximumBudget,
                                           Set<String> requiredFacilities,
                                           boolean applyBudgetFilter) {
        String normalizedCity = city == null ? "" : city.trim();
        Set<String> facilities = requiredFacilities == null
                ? new HashSet<>() : requiredFacilities;

        return hotels.stream()
                .filter(hotel -> normalizedCity.isEmpty()
                        || hotel.getCity().equalsIgnoreCase(normalizedCity))
                .filter(hotel -> !applyBudgetFilter || maximumBudget <= 0
                        || hotel.getPricePerNight() <= maximumBudget)
                .filter(hotel -> !applyBudgetFilter || facilities.isEmpty()
                        || facilities.stream().allMatch(required -> hotel.getFacilities().stream()
                                .anyMatch(facility -> facility.equalsIgnoreCase(required))))
                .map(hotel -> new Recommendation(hotel,
                        calculateMatchingPercentage(hotel, normalizedCity, maximumBudget, facilities)))
                .sorted(Comparator.comparingDouble(Recommendation::getMatchingPercentage).reversed()
                        .thenComparing((Recommendation item) -> item.getHotel().getRating(),
                                Comparator.reverseOrder())
                        .thenComparing(item -> item.getHotel().getName()))
                .collect(Collectors.toCollection(ArrayList::new));
    }

    @Override
    protected double calculateMatchingPercentage(Hotel hotel, String city, int maximumBudget,
                                                  Set<String> requiredFacilities) {
        double locationScore = city.isEmpty() ? 0.5
                : hotel.getCity().equalsIgnoreCase(city) ? 1.0 : 0.0;

        double budgetScore = 1.0;
        if (maximumBudget > 0) {
            double remainingBudget = Math.max(0, maximumBudget - hotel.getPricePerNight());
            budgetScore = 0.5 + 0.5 * (remainingBudget / maximumBudget);
        }

        double facilitiesScore = 1.0;
        if (!requiredFacilities.isEmpty()) {
            // Facility preferences improve a hotel's rank rather than hiding partial matches.
            long matches = requiredFacilities.stream()
                    .filter(required -> hotel.getFacilities().stream()
                            .anyMatch(facility -> facility.equalsIgnoreCase(required)))
                    .count();
            facilitiesScore = (double) matches / requiredFacilities.size();
        }

        double ratingScore = hotel.getRating() / 5.0;
        double total = locationScore * LOCATION_WEIGHT
                + budgetScore * BUDGET_WEIGHT
                + facilitiesScore * FACILITIES_WEIGHT
                + ratingScore * RATING_WEIGHT;
        return Math.round(total * 10.0) / 10.0;
    }
}
