package service;

import model.Hotel;
import model.Recommendation;

import java.util.List;
import java.util.Set;

public abstract class RecommendationEngine {
    public abstract List<Recommendation> recommend(List<Hotel> hotels, String city,
                                                    int maximumBudget,
                                                    Set<String> requiredFacilities,
                                                    boolean applyBudgetFilter);

    protected abstract double calculateMatchingPercentage(Hotel hotel, String city,
                                                           int maximumBudget,
                                                           Set<String> requiredFacilities);
}
