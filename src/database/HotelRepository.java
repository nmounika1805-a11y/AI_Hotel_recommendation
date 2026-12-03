package database;

import model.BudgetHotel;
import model.Hotel;
import model.HotelSafetyInfo;
import model.LuxuryHotel;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Optional;

public class HotelRepository {
    private static final List<CityProfile> CITY_PROFILES = Arrays.asList(
            new CityProfile("blr", "Bengaluru", Arrays.asList(
                    "Koramangala", "Whitefield", "Indiranagar", "Jayanagar", "Malleshwaram",
                    "Electronic City", "Hebbal", "HSR Layout", "MG Road", "Yelahanka")),
            new CityProfile("mys", "Mysuru", Arrays.asList(
                    "Nazarbad", "VV Mohalla", "Saraswathipuram", "Gokulam", "Lashkar Mohalla",
                    "Hebbal", "Vijayanagar", "Siddhartha Layout", "Mandi Mohalla", "Chamundi Hill Road")),
            new CityProfile("goa", "Goa", Arrays.asList(
                    "Candolim", "Calangute", "Panaji", "Benaulim", "Palolem",
                    "Anjuna", "Morjim", "Margao", "Arambol", "Colva")),
            new CityProfile("hyd", "Hyderabad", Arrays.asList(
                    "Jubilee Hills", "Gachibowli", "Banjara Hills", "Begumpet", "Hitech City",
                    "Madhapur", "Kondapur", "Secunderabad", "Himayatnagar", "Kukatpally")),
            new CityProfile("maa", "Chennai", Arrays.asList(
                    "T. Nagar", "OMR", "Adyar", "Besant Nagar", "Mylapore",
                    "Anna Nagar", "Nungambakkam", "Velachery", "Egmore", "Guindy")),
            new CityProfile("bom", "Mumbai", Arrays.asList(
                    "Andheri", "Bandra West", "Colaba", "Dadar", "Powai",
                    "Juhu", "Lower Parel", "Fort", "Thane", "Goregaon")),
            new CityProfile("del", "Delhi", Arrays.asList(
                    "Connaught Place", "Karol Bagh", "Aerocity", "Saket", "Hauz Khas",
                    "Lajpat Nagar", "Dwarka", "Paharganj", "Vasant Kunj", "Chandni Chowk")),
            new CityProfile("cok", "Kochi", Arrays.asList(
                    "Fort Kochi", "Ernakulam", "Kakkanad", "Marine Drive", "Edappally",
                    "Mattancherry", "Vyttila", "Kalamassery", "Palarivattom", "Cherai")),
            new CityProfile("pun", "Pune", Arrays.asList(
                    "Koregaon Park", "Hinjawadi", "Baner", "Kothrud", "Viman Nagar",
                    "Shivajinagar", "Aundh", "Hadapsar", "Wakad", "Camp")),
            new CityProfile("jai", "Jaipur", Arrays.asList(
                    "C-Scheme", "Malviya Nagar", "MI Road", "Bani Park", "Vaishali Nagar",
                    "Amer Road", "Civil Lines", "Tonk Road", "Raja Park", "Pink City")),
            new CityProfile("oot", "Ooty", Arrays.asList(
                    "Charing Cross", "Fern Hill", "Lovedale", "Coonoor Road", "Doddabetta",
                    "Botanical Garden Road", "Ooty Lake", "Fingerpost", "Elk Hill", "Woodcock Road")),
            new CityProfile("man", "Manali", Arrays.asList(
                    "Old Manali", "Mall Road", "Vashisht", "Aleo", "Prini",
                    "Naggar Road", "Log Huts", "Simsa", "Shuru", "Kullu Road")),
            new CityProfile("coo", "Coorg", Arrays.asList(
                    "Madikeri", "Kushalnagar", "Virajpet", "Siddapur", "Gonikoppal",
                    "Somwarpet", "Murnad", "Napoklu", "Bhagamandala", "Talacauvery Road")),
            new CityProfile("mlr", "Mangaluru", Arrays.asList(
                    "Hampankatta", "Kankanady", "Kadri", "Bejai", "Surathkal",
                    "Bolar", "Lalbagh", "Panambur", "Mannagudda", "Ullal")),
            new CityProfile("vsk", "Visakhapatnam", Arrays.asList(
                    "Dwaraka Nagar", "MVP Colony", "Beach Road", "Madhurawada", "Gajuwaka",
                    "Rushikonda", "Siripuram", "Waltair", "Seethammadhara", "Jagadamba Centre"))
    );

    private static final List<HotelTemplate> DEMO_HOTELS = Arrays.asList(
            new HotelTemplate("Pocket Nest", 950, 3.8,
                    Arrays.asList("Wi-Fi", "Parking", "Air conditioning"),
                    true, false, false, true, false, false),
            new HotelTemplate("Little Loom Inn", 1400, 4.0,
                    Arrays.asList("Free breakfast", "Parking", "Air conditioning"),
                    true, false, true, true, false, false),
            new HotelTemplate("City Steps Stay", 1950, 4.1,
                    Arrays.asList("Wi-Fi", "Parking", "Air conditioning"),
                    true, true, true, true, false, false),
            new HotelTemplate("Tamarind Courtyard", 2800, 4.2,
                    Arrays.asList("Wi-Fi", "Free breakfast", "Parking"),
                    true, false, true, true, true, false),
            new HotelTemplate("Riverstone Rooms", 4100, 4.3,
                    Arrays.asList("Wi-Fi", "Swimming pool", "Parking"),
                    true, true, true, true, false, false),
            new HotelTemplate("Meadowline Hotel", 5800, 4.4,
                    Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast"),
                    true, true, true, true, true, false),
            new HotelTemplate("Glasshouse Suites", 7800, 4.5,
                    Arrays.asList("Wi-Fi", "Free breakfast", "Parking", "Gym"),
                    true, true, true, true, true, false),
            new HotelTemplate("Skyline Retreat", 11400, 4.6,
                    Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Parking"),
                    true, true, true, true, true, false),
            new HotelTemplate("Amber Crown Resort", 16500, 4.7,
                    Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Spa"),
                    true, true, true, true, true, true),
            new HotelTemplate("Grand Terrace Suites", 28500, 4.9,
                    Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Parking", "Spa"),
                    true, true, true, true, true, true)
    );

    private final List<Hotel> hotels = new ArrayList<>();

    public HotelRepository() {
        addSampleHotels();
        addExpandedDemoHotels();
        addIllustrativeSafetyData();
    }

    public List<Hotel> findAll() {
        return new ArrayList<>(hotels);
    }

    public Optional<Hotel> findById(String id) {
        return hotels.stream().filter(hotel -> hotel.getId().equals(id)).findFirst();
    }

    private void addSampleHotels() {
        // These illustrative records keep the project database-free and easy to run.
        hotels.add(new LuxuryHotel("blr-001", "The Leela Palace Bengaluru", "Bengaluru",
                "Old Airport Road", 18500, 4.8, "+91 80 2521 1234",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Spa", "Restaurant"),
                image("photo-1566073771259-6a8506099945"),
                "A garden-style palace hotel with elegant rooms and a tranquil outdoor pool."));
        hotels.add(new BudgetHotel("blr-002", "Bloomrooms @ Indiranagar", "Bengaluru",
                "Indiranagar", 4200, 4.3, "+91 80 4710 5050",
                Arrays.asList("Wi-Fi", "Free breakfast", "Air conditioning"),
                image("photo-1551882547-ff40c63fe5fa"),
                "A cheerful, well-connected stay close to Indiranagar cafes and shops."));
        hotels.add(new Hotel("blr-003", "The Chancery Pavilion", "Bengaluru",
                "Residency Road", 7600, 4.2, "+91 80 4141 4141",
                Arrays.asList("Wi-Fi", "Swimming pool", "Restaurant", "Gym"),
                image("photo-1564501049412-61c2a3083791"),
                "A comfortable city hotel near central Bengaluru business and shopping areas."));
        hotels.add(new Hotel("blr-004", "Cedar Lane Suites", "Bengaluru",
                "Whitefield", 6900, 4.4, "+91 80 5550 0104",
                Arrays.asList("Wi-Fi", "Free breakfast", "Restaurant", "Air conditioning"),
                image("photo-1551882547-ff40c63fe5fa"),
                "A relaxed suite-style stay close to Whitefield's business and dining district."));

        hotels.add(new LuxuryHotel("mys-001", "Radisson Blu Plaza Hotel Mysore", "Mysuru",
                "M.G. Road", 11200, 4.7, "+91 821 710 1234",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Spa", "Restaurant"),
                image("photo-1571896349842-33c89424de2d"),
                "A polished hotel with views of Chamundi Hills and easy access to Mysore Palace."));
        hotels.add(new BudgetHotel("mys-002", "Southern Star Mysore", "Mysuru",
                "Vinoba Road", 5100, 4.2, "+91 821 242 6426",
                Arrays.asList("Wi-Fi", "Free breakfast", "Swimming pool", "Restaurant"),
                image("photo-1542314831-068cd1dbfeeb"),
                "A relaxed heritage-inspired hotel within reach of the city's main sights."));
        hotels.add(new Hotel("mys-003", "Royal Orchid Metropole", "Mysuru",
                "Jhansi Lakshmibai Road", 8900, 4.5, "+91 821 425 5566",
                Arrays.asList("Wi-Fi", "Swimming pool", "Restaurant", "Garden"),
                image("photo-1582719478250-c89cae4dc85b"),
                "A heritage property set in a former royal guesthouse, with leafy courtyards."));
        hotels.add(new Hotel("mys-004", "Mysore Garden House", "Mysuru",
                "Nazarbad", 6400, 4.3, "+91 821 555 0104",
                Arrays.asList("Wi-Fi", "Free breakfast", "Restaurant", "Garden"),
                image("photo-1542314831-068cd1dbfeeb"),
                "A garden-side stay within easy reach of Mysuru's palace and city centre."));

        hotels.add(new LuxuryHotel("goa-001", "Taj Exotica Resort & Spa", "Goa",
                "Benaulim, South Goa", 24500, 4.8, "+91 832 668 3333",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Beach access", "Spa"),
                image("photo-1575429198097-0414ec08e8cd"),
                "A Mediterranean-inspired beachfront resort surrounded by tropical gardens."));
        hotels.add(new Hotel("goa-002", "Alila Diwa Goa", "Goa",
                "Majorda, South Goa", 17800, 4.6, "+91 832 274 6800",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Spa", "Restaurant"),
                image("photo-1571896349842-33c89424de2d"),
                "A contemporary resort near Majorda Beach, known for its serene pool and gardens."));
        hotels.add(new BudgetHotel("goa-003", "The Baga Beach Resort", "Goa",
                "Baga, North Goa", 6200, 4.1, "+91 832 671 1111",
                Arrays.asList("Wi-Fi", "Swimming pool", "Restaurant"),
                image("photo-1566073771259-6a8506099945"),
                "A casual coastal base close to Baga Beach, local restaurants and nightlife."));
        hotels.add(new Hotel("goa-004", "Palm Tide Retreat", "Goa",
                "Candolim, North Goa", 9800, 4.3, "+91 832 555 0104",
                Arrays.asList("Wi-Fi", "Swimming pool", "Beach access", "Restaurant"),
                image("photo-1575429198097-0414ec08e8cd"),
                "A laid-back coastal retreat near Candolim's beach, cafes and local markets."));

        hotels.add(new LuxuryHotel("hyd-001", "Taj Krishna", "Hyderabad",
                "Banjara Hills", 15500, 4.7, "+91 40 6666 2323",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Spa", "Restaurant"),
                image("photo-1564501049412-61c2a3083791"),
                "A gracious city hotel with a landscaped pool and views across Banjara Hills."));
        hotels.add(new Hotel("hyd-002", "ITC Kakatiya", "Hyderabad",
                "Begumpet", 13900, 4.6, "+91 40 2340 0132",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Restaurant", "Gym"),
                image("photo-1566073771259-6a8506099945"),
                "A landmark hotel with refined dining and convenient access to central Hyderabad."));
        hotels.add(new BudgetHotel("hyd-003", "Lemon Tree Hotel, Gachibowli", "Hyderabad",
                "Gachibowli", 5800, 4.2, "+91 40 4423 2323",
                Arrays.asList("Wi-Fi", "Free breakfast", "Swimming pool", "Gym"),
                image("photo-1551882547-ff40c63fe5fa"),
                "A bright, practical hotel close to Hyderabad's financial district and IT offices."));
        hotels.add(new Hotel("hyd-004", "Deccan Courtyard Stay", "Hyderabad",
                "Jubilee Hills", 8200, 4.4, "+91 40 5550 0104",
                Arrays.asList("Wi-Fi", "Free breakfast", "Restaurant", "Garden"),
                image("photo-1564501049412-61c2a3083791"),
                "A welcoming city stay near Jubilee Hills dining and entertainment."));

        hotels.add(new LuxuryHotel("maa-001", "Taj Coromandel", "Chennai",
                "Nungambakkam", 16900, 4.7, "+91 44 6600 2827",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Spa", "Restaurant"),
                image("photo-1582719478250-c89cae4dc85b"),
                "An elegant city landmark with acclaimed dining and a central Chennai location."));
        hotels.add(new Hotel("maa-002", "The Park Chennai", "Chennai",
                "Nungambakkam", 9200, 4.2, "+91 44 4267 6000",
                Arrays.asList("Wi-Fi", "Swimming pool", "Restaurant", "Gym"),
                image("photo-1542314831-068cd1dbfeeb"),
                "A stylish hotel in a former film-studio setting, near Chennai's cultural district."));
        hotels.add(new BudgetHotel("maa-003", "Ginger Chennai, Vadapalani", "Chennai",
                "Vadapalani", 3900, 4.0, "+91 44 6666 3333",
                Arrays.asList("Wi-Fi", "Free breakfast", "Restaurant"),
                image("photo-1551882547-ff40c63fe5fa"),
                "A smart, simple stay with easy access to Vadapalani and the metro."));
        hotels.add(new Hotel("maa-004", "Marina Bay Courtyard", "Chennai",
                "Besant Nagar", 7400, 4.3, "+91 44 5550 0104",
                Arrays.asList("Wi-Fi", "Restaurant", "Air conditioning", "Garden"),
                image("photo-1542314831-068cd1dbfeeb"),
                "A calm city base near Besant Nagar's promenade, cafes and neighbourhood shops."));

        hotels.add(new LuxuryHotel("bom-001", "The Taj Mahal Palace", "Mumbai",
                "Apollo Bunder, Colaba", 28500, 4.9, "+91 22 6665 3366",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Spa", "Restaurant"),
                image("photo-1566073771259-6a8506099945"),
                "An iconic waterfront hotel overlooking the Gateway of India and Mumbai Harbour."));
        hotels.add(new LuxuryHotel("bom-002", "Trident, Nariman Point", "Mumbai",
                "Nariman Point", 19500, 4.7, "+91 22 6632 4343",
                Arrays.asList("Wi-Fi", "Swimming pool", "Free breakfast", "Restaurant", "Gym"),
                image("photo-1571896349842-33c89424de2d"),
                "A contemporary marine-drive-side hotel with sweeping Arabian Sea views."));
        hotels.add(new Hotel("bom-003", "Abode Bombay", "Mumbai",
                "Colaba", 7800, 4.4, "+91 22 4922 2222",
                Arrays.asList("Wi-Fi", "Free breakfast", "Restaurant"),
                image("photo-1582719478250-c89cae4dc85b"),
                "A boutique hotel in a restored Colaba building, close to galleries and landmarks."));
        hotels.add(new Hotel("bom-004", "Harbourlight Boutique Stay", "Mumbai",
                "Bandra West", 11800, 4.5, "+91 22 5550 0104",
                Arrays.asList("Wi-Fi", "Free breakfast", "Restaurant", "Gym"),
                image("photo-1571896349842-33c89424de2d"),
                "A contemporary boutique stay close to Bandra's waterfront, shops and cafes."));
    }

    private void addExpandedDemoHotels() {
        String[] imageIds = {
                "photo-1551882547-ff40c63fe5fa",
                "photo-1566073771259-6a8506099945",
                "photo-1571896349842-33c89424de2d",
                "photo-1582719478250-c89cae4dc85b"
        };
        int cityIndex = 0;
        for (CityProfile city : CITY_PROFILES) {
            for (int hotelIndex = 0; hotelIndex < DEMO_HOTELS.size(); hotelIndex++) {
                HotelTemplate template = DEMO_HOTELS.get(hotelIndex);
                String id = "demo-" + city.code + "-" + String.format(Locale.ROOT, "%02d", hotelIndex + 1);
                double rating = Math.min(4.9, template.rating + (cityIndex % 3) * 0.1);
                Hotel hotel = new Hotel(id, template.name + " " + city.name, city.name,
                        city.locations.get(hotelIndex), template.pricePerNight, rating,
                        "DEMO-" + city.code.toUpperCase(Locale.ROOT) + "-" + (hotelIndex + 1),
                        template.facilities, image(imageIds[hotelIndex % imageIds.length]),
                        "Illustrative demonstration listing near " + city.locations.get(hotelIndex)
                                + " in " + city.name + ". Hotel details and facilities are sample data.");
                hotel.setSafetyInfo(new HotelSafetyInfo(template.reception24Hours,
                        template.cctvCommonAreas, template.secureEntry, template.wellLitCommonAreas,
                        template.emergencyContactListed, template.trainedSecurityStaff));
                hotels.add(hotel);
            }
            cityIndex++;
        }
    }

    private void addIllustrativeSafetyData() {
        // Demo-only flags exercise the preference and comparison UI; none are verified claims.
        setSafety("blr-001", true, true, true, true, true, true);
        setSafety("blr-002", true, false, true, true, false, false);
        setSafety("blr-003", true, true, true, true, false, false);
        setSafety("blr-004", true, false, true, true, false, false);
        setSafety("mys-001", true, true, true, true, true, false);
        setSafety("mys-002", true, true, true, true, false, false);
        setSafety("mys-003", true, false, true, false, false, false);
        setSafety("mys-004", true, true, true, true, false, false);
        setSafety("goa-001", true, true, true, true, true, true);
        setSafety("goa-002", true, true, true, true, true, false);
        setSafety("goa-003", true, false, true, false, false, false);
        setSafety("goa-004", true, true, true, true, false, false);
        setSafety("hyd-001", true, true, true, true, true, false);
        setSafety("hyd-002", true, true, true, true, false, false);
        setSafety("hyd-003", true, false, true, true, false, false);
        setSafety("hyd-004", true, false, true, true, true, false);
        setSafety("maa-001", true, true, true, true, true, false);
        setSafety("maa-002", true, false, true, true, false, false);
        setSafety("maa-003", true, false, false, true, false, false);
        setSafety("maa-004", true, true, true, true, false, false);
        setSafety("bom-001", true, true, true, true, true, true);
        setSafety("bom-002", true, true, true, true, true, false);
        setSafety("bom-003", true, false, true, true, false, false);
        setSafety("bom-004", true, true, true, true, true, false);
    }

    private void setSafety(String hotelId, boolean reception24Hours, boolean cctvCommonAreas,
                           boolean secureEntry, boolean wellLitCommonAreas,
                           boolean emergencyContactListed, boolean trainedSecurityStaff) {
        findById(hotelId).ifPresent(hotel -> hotel.setSafetyInfo(new HotelSafetyInfo(
                reception24Hours, cctvCommonAreas, secureEntry, wellLitCommonAreas,
                emergencyContactListed, trainedSecurityStaff)));
    }

    private String image(String photoId) {
        return "https://images.unsplash.com/" + photoId
                + "?auto=format&fit=crop&w=1100&q=82";
    }

    private static final class CityProfile {
        private final String code;
        private final String name;
        private final List<String> locations;

        private CityProfile(String code, String name, List<String> locations) {
            this.code = code;
            this.name = name;
            this.locations = locations;
        }
    }

    private static final class HotelTemplate {
        private final String name;
        private final int pricePerNight;
        private final double rating;
        private final List<String> facilities;
        private final boolean reception24Hours;
        private final boolean cctvCommonAreas;
        private final boolean secureEntry;
        private final boolean wellLitCommonAreas;
        private final boolean emergencyContactListed;
        private final boolean trainedSecurityStaff;

        private HotelTemplate(String name, int pricePerNight, double rating, List<String> facilities,
                              boolean reception24Hours, boolean cctvCommonAreas,
                              boolean secureEntry, boolean wellLitCommonAreas,
                              boolean emergencyContactListed, boolean trainedSecurityStaff) {
            this.name = name;
            this.pricePerNight = pricePerNight;
            this.rating = rating;
            this.facilities = facilities;
            this.reception24Hours = reception24Hours;
            this.cctvCommonAreas = cctvCommonAreas;
            this.secureEntry = secureEntry;
            this.wellLitCommonAreas = wellLitCommonAreas;
            this.emergencyContactListed = emergencyContactListed;
            this.trainedSecurityStaff = trainedSecurityStaff;
        }
    }
}
