# AI-Based Hotel Recommendation System

A beginner-friendly hotel search mini project built with Core Java, the Java built-in `HttpServer`, and plain HTML, CSS and JavaScript. It uses no frameworks, external Java libraries, or database.

## Requirements

- Java Development Kit (JDK) 11 or later
- Visual Studio Code (optional, for editing and running in its terminal)

## Run from the VS Code terminal

Open the `AIHotelRecommendation` project folder in VS Code, then open **Terminal → New Terminal**. Run these commands from the project root:

```powershell
javac --add-modules jdk.httpserver -d out src\model\*.java src\database\*.java src\service\*.java src\server\*.java
java --add-modules jdk.httpserver -cp out server.HotelServer
```

Open [http://localhost:8080](http://localhost:8080) in a browser. Keep the terminal open while using the app. Press **Ctrl+C** in the terminal to stop it.

The server listens on both IPv4 and IPv6 loopback addresses so `localhost` works when a browser prefers either address. If port 8080 is already occupied, startup reports that clearly; stop the other server process and retry.

The `out` directory contains compiled `.class` files and is created by the compile command. No dependency installation or build tool is needed.

## Features

- Search 174 clearly labelled demonstration stays across Bengaluru, Mysuru, Goa, Hyderabad, Chennai, Mumbai, Delhi, Kochi, Pune, Jaipur, Ooty, Manali, Coorg, Mangaluru and Visakhapatnam. Each city has at least 10 listings.
- Filter by maximum nightly budget and Wi-Fi, swimming pool, free breakfast or parking.
- Sort results by recommendation score, lowest price or highest rating.
- View matching percentages, hotel category, sample prices, ratings and facilities.
- Find nearby hotels in the selected city without applying a budget filter.
- Open hotel details, including description, facilities, sample price and clearly marked demo contact information.
- Use the optional women-friendly demo preference, inspect hotel safety fields, and compare up to three sample listings.
- Ask the rule-based assistant to search using city aliases (Bangalore/Bengaluru and Mysore/Mysuru), budget, category or facilities. The assistant can return all matching hotels and link to their cards.
- Use speech recognition to enter a query and text-to-speech to read assistant responses where the browser supports those features.
- Review a multi-room booking estimate, confirm a demo booking ID, see bookings created in this server session, inspect booking details and preview or confirm cancellation.
- Save and remove favourites; saved hotel IDs are stored in the browser's local storage.
- Switch the interface and assistant among English, Kannada, Hindi, Telugu, Tamil, Malayalam, Marathi, Bengali, Gujarati and Punjabi. The choice is kept in browser local storage. Local dictionaries translate interface text, assistant prompts, booking/cancellation messages and templated demonstration descriptions without a translation service; hotel names, addresses, contact details and booking IDs remain unchanged. The assistant normalizes supported native-script search terms before using the existing Java recommendation engine.

The interface translations and language preference are local and do not require a paid translation API. Images and typefaces are loaded from online sources and require an internet connection. Speech recognition and speech playback depend on browser support, installed language voices and microphone permission; typed chat remains available. Hotel names, prices, ratings, facilities, contact identifiers and safety feature values are illustrative demonstration data, not verified property information. Safety fields are not independently verified and do not guarantee personal safety. The India emergency contact area is informational only; verify current local numbers and availability.

Pre-booking and cancellation are project demonstrations only. They do not create real hotel reservations, take payments, charge a card or process refunds. Bookings are created only after the user confirms a pre-booking request. Booking details and cancellations are held in server memory and disappear when the server restarts. The local demo has no authentication; do not expose it to the public internet or enter sensitive personal information.

## How recommendations work

The recommendation engine is rule-based, not a trained machine-learning model. It calculates a weighted match from location (35%), budget (30%), selected facilities (25%) and guest rating (10%), then sorts the results by score. A city match is used when a city is selected. Within the budget, lower-priced stays receive a stronger budget score. Selected facility filters and the maximum budget exclude listings that do not match. The nearby search deliberately skips budget and facility filters.

The floating assistant is rule-based as well. It interprets common city, price, category and facility phrases, then uses the same hotel dataset and recommendation engine; it does not call an AI service or use a trained model. Voice input depends on browser support, microphone permission and network availability. If unavailable, text chat remains usable. Responses can be read using browser speech synthesis.

## Booking and cancellation rules

The demo cancellation policy is configured in `BookingService`: no demo cancellation charge at least 7 days before check-in, otherwise 20% of the estimated booking total. Change the `CancellationPolicy` constructor arguments to adjust the rule. The quote response shows the policy before confirmation. The My bookings area supports details and cancellation quotes; cancellation changes the in-memory demo status to `CANCELLED`, and no refund is processed.

## API endpoints

- `GET /api/hotels` — ranked search; accepts `city`, `budget`, `wifi`, `pool`, `breakfast`, `parking` and `womenFriendly`.
- `GET /api/hotels/nearby?city=...` — city listings without budget or preference filters.
- `GET /api/hotels/{hotelId}` — hotel details and illustrative safety data.
- `POST /api/chat` — rule-based assistant; URL-encoded message and search context. Returns matching hotel data for the chat results and “View these hotels” action.
- `POST /api/bookings/quote` — validates dates/occupancy and calculates the estimated total.
- `POST /api/bookings` — records a demo booking and returns its unique ID.
- `GET /api/bookings` and `GET /api/bookings/{bookingId}` — list or view demo bookings.
- `GET /api/bookings/{bookingId}/cancellation-quote` — preview the configured demo charge.
- `POST /api/bookings/{bookingId}/cancel` — set the demo booking status to `CANCELLED`.

## Project layout

```text
src/
  model/       Hotel, safety details, recommendation, quote and booking objects
  database/    In-memory sample hotel repository (ArrayList)
  service/     Recommendations, chatbot, booking validation and cancellation policy
  server/      HTTP API and static frontend server
frontend/
  index.html
  css/         Responsive page styles
  js/          Locale dictionaries, language persistence, search, chat and booking interactions
```

Hotels, bookings and booking reference counters live in memory and reset when the Java server restarts. A pre-booking request is not a reservation or payment.
