package model;

import java.util.ArrayList;
import java.util.List;

public class ChatResponse {
    private final String message;
    private final List<Recommendation> recommendations;

    public ChatResponse(String message, List<Recommendation> recommendations) {
        this.message = message;
        this.recommendations = new ArrayList<>(recommendations);
    }

    public String getMessage() {
        return message;
    }

    public List<Recommendation> getRecommendations() {
        return new ArrayList<>(recommendations);
    }
}
