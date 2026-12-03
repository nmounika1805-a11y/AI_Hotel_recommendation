package model;

import java.util.LinkedHashMap;
import java.util.Map;

public class HotelSafetyInfo {
    private final Map<String, Boolean> features = new LinkedHashMap<>();

    public HotelSafetyInfo(boolean reception24Hours, boolean cctvCommonAreas,
                           boolean secureEntry, boolean wellLitCommonAreas,
                           boolean emergencyContactListed, boolean trainedSecurityStaff) {
        features.put("24/7 reception", reception24Hours);
        features.put("CCTV in common areas", cctvCommonAreas);
        features.put("Secure entry systems", secureEntry);
        features.put("Well-lit common areas", wellLitCommonAreas);
        features.put("Emergency contact listed", emergencyContactListed);
        features.put("Trained hotel security staff", trainedSecurityStaff);
    }

    public Map<String, Boolean> getFeatures() {
        return new LinkedHashMap<>(features);
    }

    public int getListedFeatureCount() {
        return (int) features.values().stream().filter(Boolean::booleanValue).count();
    }

    public boolean isWomenFriendlyDemoMatch() {
        return getListedFeatureCount() >= 4;
    }

    public String getNotice() {
        return "Illustrative project data only; not independently verified. Confirm details directly "
                + "with the property. These features do not guarantee personal safety.";
    }
}
