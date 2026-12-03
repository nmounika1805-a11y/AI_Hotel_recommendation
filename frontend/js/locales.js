(() => {
    "use strict";

    const languages = {
        en: { label: "English", code: "en-IN", locale: "en-IN" },
        kn: { label: "ಕನ್ನಡ", code: "kn-IN", locale: "kn-IN" },
        hi: { label: "हिन्दी", code: "hi-IN", locale: "hi-IN" },
        te: { label: "తెలుగు", code: "te-IN", locale: "te-IN" },
        ta: { label: "தமிழ்", code: "ta-IN", locale: "ta-IN" },
        ml: { label: "മലയാളം", code: "ml-IN", locale: "ml-IN" },
        mr: { label: "मराठी", code: "mr-IN", locale: "mr-IN" },
        bn: { label: "বাংলা", code: "bn-IN", locale: "bn-IN" },
        gu: { label: "ગુજરાતી", code: "gu-IN", locale: "gu-IN" },
        pa: { label: "ਪੰਜਾਬੀ", code: "pa-IN", locale: "pa-IN" }
    };

    const english = {
        language: "Language",
        pageTitle: "Staywise — Find your kind of stay",
        pageDescription: "Find a stay that fits your city, budget and travel preferences.",
        discover: "Discover",
        saved: "Saved",
        myBookings: "My bookings",
        findStay: "Find a stay",
        heroEyebrow: "A better way to get away",
        heroTitle: "Find a stay that feels like you.",
        heroCopy: "Thoughtful recommendations for wherever the road takes you.",
        heroNote: "Personalized picks, without the endless scrolling.",
        heroCaption: "Somewhere worth slowing down",
        heroStamp: "YOUR NEXT CHAPTER",
        tripEyebrow: "YOUR TRIP, YOUR WAY",
        tripTitle: "Where to next?",
        tripAside: "A few little details help us find your perfect place to land.",
        destination: "DESTINATION",
        budget: "MAXIMUM BUDGET",
        perNight: "PER NIGHT",
        anyBudget: "Any budget",
        findMyStay: "Find my stay",
        extras: "THE LITTLE EXTRAS",
        wifi: "Wi-Fi",
        pool: "Swimming pool",
        breakfast: "Free breakfast",
        parking: "Parking",
        womenFriendly: "Women-friendly demo preference",
        nearby: "Find nearby hotels",
        defaultResultsEyebrow: "A FEW PLACES WE LOVE",
        defaultResultsTitle: "Made for your kind of trip",
        sortBy: "Sort by",
        recommended: "Recommended",
        lowestPrice: "Lowest price",
        highestRating: "Highest rating",
        demoDisclaimer: "Demonstration data only: hotel names, prices, ratings, contacts, facilities and safety details are illustrative, not verified property information.",
        transparency: "TRANSPARENCY FIRST",
        safetyTitle: "Compare listed safety features",
        safetySummary: "Select hotels with “Compare safety” on their cards.",
        safetyDisclaimer: "All hotel safety information in this project is illustrative demo data, not independently verified. Confirm details directly with each property. Listed features do not guarantee personal safety.",
        noHotelsSelected: "No hotels selected. You can compare up to three sample listings.",
        feature: "Feature",
        remove: "Remove",
        listedDemo: "Listed in demo data",
        notListedDemo: "Not listed in demo data",
        indiaContacts: "INDIA · GENERAL CONTACTS",
        urgentHelp: "Need urgent help?",
        emergency: "Emergency response",
        womenHelpline: "Women Helpline",
        emergencyDisclaimer: "Emergency numbers and availability can vary. Confirm current local contacts; this demo is not an emergency service.",
        demoRequests: "YOUR DEMO REQUESTS",
        refreshBookings: "Refresh bookings",
        bookingDisclaimer: "Only pre-bookings created during this server session appear here. Demo data resets when the server restarts.",
        emptyBookings: "No demo bookings yet. Choose Pre-book on a hotel to create one.",
        morePersonal: "A LITTLE MORE PERSONAL",
        howTitle: "Good stays. Better matched.",
        step1Title: "Tell us what matters",
        step1Text: "Your city, budget and the comforts you can't travel without.",
        step2Title: "See your best matches",
        step2Text: "We rank each stay against your preferences and guest rating.",
        step3Title: "Make it yours",
        step3Text: "Save a favourite, explore the details or send a pre-booking request.",
        recommendationNote: "Matching scores are produced by simple weighted rules, not a trained machine-learning model.",
        footerText: "Made for finding your next favorite place.",
        closeDetails: "Close hotel details",
        oneStep: "ONE STEP CLOSER",
        requestBooking: "Request a pre-booking",
        bookingProjectNotice: "Project demonstration only. This does not create a real hotel reservation or take payment.",
        fullName: "Full name",
        phoneNumber: "Phone number",
        emailAddress: "Email address",
        optional: "OPTIONAL",
        checkIn: "Check-in",
        checkOut: "Check-out",
        guests: "Guests",
        guest: "guest",
        room: "room",
        rooms: "Rooms",
        reviewEstimate: "Review estimate",
        confirmBooking: "Confirm demo booking",
        bookingConfirmed: "Demo booking confirmed",
        estimatedTotal: "Estimated total",
        cancellationPolicy: "Cancellation policy",
        viewBookings: "View My bookings",
        viewDetails: "Details",
        preBook: "Pre-book",
        compareSafety: "Compare safety",
        selectedSafety: "Selected for safety comparison",
        saveHotel: "Save hotel",
        removeSavedHotel: "Remove saved hotel",
        yourMatch: "YOUR MATCH",
        perNightSample: "per night · sample price",
        noSaved: "No saved stays just yet.",
        saveHint: "Tap the heart on a hotel card and it will be waiting here.",
        noMatch: "Nothing quite matched.",
        noMatchHint: "Try a higher budget, fewer extras or another city to see more options.",
        stays: "stays",
        stay: "stay",
        safetyInfo: "Safety information",
        listed: "Listed in demo data",
        notListed: "Not listed in demo data",
        safetyNotice: "Safety information has not been independently verified and does not guarantee personal safety.",
        contactNotVerified: "Demo contact only (not verified):",
        samplePrice: "Sample price:",
        sampleDescription: "Illustrative demonstration listing near {location} in {city}. Hotel details and facilities are sample data.",
        requestPreBooking: "Request a pre-booking",
        loadingDetails: "Loading hotel details…",
        loadingBookings: "Loading your demo bookings…",
        bookingId: "Booking ID",
        bookingRecorded: "Demo booking recorded.",
        noRealBooking: "No real hotel reservation or payment was made.",
        noRealReservation: "This is a project demonstration only; no real reservation or payment.",
        guestLabel: "Guest",
        phoneLabel: "Phone",
        datesLabel: "Dates",
        guestsRooms: "Guests / rooms",
        totalLabel: "Estimated total",
        statusLabel: "Status",
        cancellationCharge: "Demo cancellation charge",
        cancellationNote: "Demonstration only: this is not a real reservation, charge or refund.",
        viewBookingDetails: "View booking details",
        hideBookingDetails: "Hide booking details",
        reviewCancellation: "Review cancellation",
        checkingCancellation: "Checking the demo cancellation policy…",
        applicableCharge: "Applicable demo cancellation charge:",
        confirmCancellation: "Confirm demo cancellation",
        keepBooking: "Keep booking",
        bookingCancelled: "Demo booking {id} cancelled.",
        noRefund: "No real refund has been processed.",
        processing: "Processing your message…",
        readAloud: "Read aloud",
        viewTheseHotels: "View these hotels",
        chatTry: "Try “Goa under 10000 with a pool”",
        chatAria: "Message the hotel assistant",
        voiceAria: "Start voice input",
        sendMessage: "Send message",
        assistantName: "Staywise assistant",
        assistantNote: "Rule-based demo · not trained AI",
        assistantWelcome: "Hi! Ask me to find hotels by city, budget or facilities—or ask about booking, cancellation and safety. I use simple rules, not a trained AI model.",
        listening: "Listening… Speak now.",
        voiceCaptured: "Voice captured. Review it or press Send.",
        speechUnsupported: "Voice input is not supported here. You can still chat by typing.",
        voiceUnavailable: "Voice input is unavailable; type your message instead",
        useVoiceInput: "Use voice input",
        unsupportedVoiceLanguage: "Speech recognition does not support this language in your browser. You can still type your message.",
        micDenied: "Microphone permission was denied. Allow microphone access or type your message.",
        speechBlocked: "Speech recognition is blocked by this browser. You can type your message.",
        noMicrophone: "No microphone is available. Connect one or type your message.",
        noSpeech: "No speech was detected. Try again or type your message.",
        speechNetwork: "Speech recognition could not connect. Check your connection or type your message.",
        voiceStopped: "Voice input was stopped. You can try again or type your message.",
        unsupportedPlayback: "Speech playback is unavailable in this browser. You can read the reply above.",
        reading: "Reading the response aloud…",
        speechPlaybackError: "Speech playback failed. You can read the reply above.",
        voiceEnded: "Voice input ended without a complete phrase. Try again or type your message.",
        microphoneRequest: "Requesting microphone access…",
        waitAssistant: "Please wait for the assistant to finish processing.",
        closeAssistant: "Close assistant",
        viewHotels: "View these hotels",
        assistantMatches: "Assistant hotel suggestions",
        matchCount: "Found {count} demonstration hotels in {city}.",
        allPrices: "All prices",
        perRoomNight: "per room per night",
        rating: "Rating",
        matching: "match",
        requestFailed: "The request could not be completed.",
        serverUnavailable: "Could not connect to the hotel server.",
        chatUnavailable: "The assistant could not connect to the hotel service.",
        savedFailed: "Your browser could not save favourites. Check its storage settings.",
        speechCouldNotStart: "Voice input could not start.",
        speechCouldNotPlay: "Speech playback could not start.",
        categoryBudget: "Budget stay",
        categoryAffordable: "Affordable stay",
        categoryMid: "Mid-range stay",
        categoryPremium: "Premium stay",
        categoryLuxury: "Luxury stay",
        findingStays: "Finding stays that fit your trip…",
        nearbyResultsTitle: "Stays around {city}",
        nearbyResultsEyebrow: "A LITTLE CLOSER TO THE ACTION",
        nearbyLoading: "Exploring hotels around {city}, without a budget filter…",
        savedResultsTitle: "Your saved stays",
        savedResultsEyebrow: "KEPT CLOSE FOR LATER",
        loadingSaved: "Gathering your saved stays…",
        nights: "nights",
        night: "night",
        toDate: "to",
        viewImage: "View of {name}",
        perRoomNight: "per room per night",
        cancelled: "CANCELLED",
        confirmedDemo: "CONFIRMED (DEMO)",
        reception: "24/7 reception",
        cctv: "CCTV in common areas",
        wellLit: "Well-lit entrances",
        womenStaff: "Women staff available",
        secureLocks: "Secure room locks",
        transportDesk: "Verified transport desk",
        secureEntry: "Secure entry systems",
        emergencyContact: "Emergency contact listed",
        trainedSecurity: "Trained hotel security staff",
        fromComparison: "from comparison",
        speechLanguageFallback: "No installed voice was found for this language. The browser may use its default voice.",
        voiceFailed: "Voice input failed",
        voiceAlreadyActive: "Voice input is already active. Wait for it to finish or type your message.",
        stopVoiceInput: "Stop voice input",
        finishingVoice: "Finishing voice capture…",
        assistantRuleBased: "RULE-BASED MATCHES",
        mainNavigation: "Main navigation",
        heroImage: "A calm, sunlit hotel escape",
        askAssistant: "Ask Staywise",
        voiceStopTitle: "Stop voice input",
        guestsUnit: "guest",
        roomsUnit: "room",
        errorLabel: "Error:",
        chatResultPrefix: "Found {count} demonstration hotels in {city}:",
        chatNoResults: "I couldn't find sample hotels matching those filters in {city}. Try changing your budget or preferences.",
        noHotelsMessage: "No hotels match those filters.",
        ratingOutOf: "rated {rating} out of 5",
        perNightShort: "per night",
        matchPercent: "{value}% match",
        cancellationPolicyText: "Cancel at least 7 days before check-in for no demo cancellation charge. Later cancellations incur 20% of the estimated total. This demo policy does not create a real refund or charge.",
        requestError: "The request could not be completed.",
        invalidDateError: "Enter valid check-in and check-out dates.",
        pastDateError: "Check-in must be a future date.",
        checkoutError: "Check-out must be after check-in.",
        invalidNameError: "Enter a guest name between 2 and 80 characters.",
        invalidPhoneError: "Enter a valid phone number with 7 to 15 digits.",
        invalidEmailError: "Enter a valid email address or leave it blank.",
        invalidGuestsError: "Guest count must be between 1 and 12.",
        invalidRoomsError: "Room count must be between 1 and 5.",
        genericError: "Something went wrong. Please try again."
    };

    const translations = {
        en: english,
        kn: {
            language:"ಭಾಷೆ",discover:"ಅನ್ವೇಷಿಸಿ",saved:"ಉಳಿಸಿದವು",myBookings:"ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು",findStay:"ವಸತಿ ಹುಡುಕಿ",
            heroEyebrow:"ಪ್ರಯಾಣಕ್ಕೆ ಉತ್ತಮ ಮಾರ್ಗ",heroTitle:"ನಿಮ್ಮಂತೆಯೇ ಇರುವ ವಸತಿಯನ್ನು ಹುಡುಕಿ.",heroCopy:"ನಿಮ್ಮ ಪ್ರಯಾಣಕ್ಕೆ ಸೂಕ್ತವಾದ ಆಯ್ಕೆಗಳು.",heroNote:"ಅಂತ್ಯವಿಲ್ಲದ ಹುಡುಕಾಟವಿಲ್ಲದೆ ನಿಮ್ಮ ಆಯ್ಕೆಗಳು.",heroCaption:"ನಿಧಾನವಾಗಿ ನೆಮ್ಮದಿಪಡುವ ಸ್ಥಳ",heroStamp:"ನಿಮ್ಮ ಮುಂದಿನ ಅಧ್ಯಾಯ",
            tripEyebrow:"ನಿಮ್ಮ ಪ್ರವಾಸ, ನಿಮ್ಮ ರೀತಿಯಲ್ಲಿ",tripTitle:"ಮುಂದೆ ಎಲ್ಲಿಗೆ?",tripAside:"ನಿಮಗೆ ಸೂಕ್ತವಾದ ಸ್ಥಳ ಹುಡುಕಲು ಕೆಲವು ವಿವರಗಳು ಸಹಾಯ ಮಾಡುತ್ತವೆ.",destination:"ಗಮ್ಯಸ್ಥಾನ",budget:"ಗರಿಷ್ಠ ಬಜೆಟ್",perNight:"ಪ್ರತಿ ರಾತ್ರಿ",anyBudget:"ಯಾವುದೇ ಬಜೆಟ್",findMyStay:"ನನ್ನ ವಸತಿ ಹುಡುಕಿ",extras:"ಹೆಚ್ಚುವರಿ ಸೌಲಭ್ಯಗಳು",wifi:"ವೈ-ಫೈ",pool:"ಈಜುಕೊಳ",breakfast:"ಉಚಿತ ಉಪಾಹಾರ",parking:"ಪಾರ್ಕಿಂಗ್",womenFriendly:"ಮಹಿಳಾ ಸ್ನೇಹಿ ಮಾದರಿ ಆಯ್ಕೆ",nearby:"ಹತ್ತಿರದ ಹೋಟೆಲ್‌ಗಳನ್ನು ಹುಡುಕಿ",
            defaultResultsEyebrow:"ನಮಗೆ ಇಷ್ಟವಾದ ಕೆಲವು ಸ್ಥಳಗಳು",defaultResultsTitle:"ನಿಮ್ಮ ಪ್ರವಾಸಕ್ಕೆ ಸೂಕ್ತ",sortBy:"ವಿಂಗಡಿಸಿ",recommended:"ಶಿಫಾರಸು",lowestPrice:"ಕಡಿಮೆ ಬೆಲೆ",highestRating:"ಹೆಚ್ಚಿನ ರೇಟಿಂಗ್",demoDisclaimer:"ಪ್ರದರ್ಶನದ ಡೇಟಾ ಮಾತ್ರ: ಹೋಟೆಲ್ ಹೆಸರುಗಳು, ಬೆಲೆಗಳು, ರೇಟಿಂಗ್‌ಗಳು, ಸಂಪರ್ಕಗಳು, ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಸುರಕ್ಷತಾ ವಿವರಗಳು ದೃಢೀಕರಿಸದ ಮಾದರಿ ಮಾಹಿತಿಯಾಗಿವೆ.",
            transparency:"ಪಾರದರ್ಶಕತೆ ಮೊದಲು",safetyTitle:"ಪಟ್ಟಿಯಲ್ಲಿರುವ ಸುರಕ್ಷತಾ ಸೌಲಭ್ಯಗಳನ್ನು ಹೋಲಿಸಿ",safetySummary:"ಹೋಲಿಸಲು ಹೋಟೆಲ್ ಕಾರ್ಡ್‌ನಲ್ಲಿ “ಸುರಕ್ಷತೆ ಹೋಲಿಸಿ” ಆಯ್ಕೆಮಾಡಿ.",safetyDisclaimer:"ಈ ಯೋಜನೆಯ ಸುರಕ್ಷತಾ ಮಾಹಿತಿ ಮಾದರಿ ಡೇಟಾ ಮಾತ್ರ; ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿಲ್ಲ. ವಿವರಗಳನ್ನು ಹೋಟೆಲ್‌ನೊಂದಿಗೆ ದೃಢಪಡಿಸಿ. ಪಟ್ಟಿ ಮಾಡಿದ ಸೌಲಭ್ಯಗಳು ವೈಯಕ್ತಿಕ ಸುರಕ್ಷತೆಯನ್ನು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ.",noHotelsSelected:"ಯಾವುದೇ ಹೋಟೆಲ್ ಆಯ್ಕೆಮಾಡಿಲ್ಲ. ಮೂರು ಮಾದರಿ ಹೋಟೆಲ್‌ಗಳವರೆಗೆ ಹೋಲಿಸಬಹುದು.",feature:"ಸೌಲಭ್ಯ",remove:"ತೆಗೆದುಹಾಕಿ",listedDemo:"ಮಾದರಿ ಡೇಟಾದಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ",notListedDemo:"ಮಾದರಿ ಡೇಟಾದಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿಲ್ಲ",
            indiaContacts:"ಭಾರತ · ಸಾಮಾನ್ಯ ಸಂಪರ್ಕಗಳು",urgentHelp:"ತುರ್ತು ಸಹಾಯ ಬೇಕೇ?",emergency:"ತುರ್ತು ಪ್ರತಿಕ್ರಿಯೆ",womenHelpline:"ಮಹಿಳಾ ಸಹಾಯವಾಣಿ",emergencyDisclaimer:"ತುರ್ತು ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಲಭ್ಯತೆ ಬದಲಾಗಬಹುದು. ಪ್ರಸ್ತುತ ಸ್ಥಳೀಯ ಸಂಪರ್ಕಗಳನ್ನು ಪರಿಶೀಲಿಸಿ; ಇದು ತುರ್ತು ಸೇವೆಯಲ್ಲ.",demoRequests:"ನಿಮ್ಮ ಮಾದರಿ ವಿನಂತಿಗಳು",refreshBookings:"ಬುಕಿಂಗ್‌ಗಳನ್ನು ನವೀಕರಿಸಿ",bookingDisclaimer:"ಈ ಸರ್ವರ್ ಸೆಷನ್‌ನಲ್ಲಿ ಮಾಡಿದ ಮುಂಗಡ ಬುಕಿಂಗ್‌ಗಳು ಮಾತ್ರ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ. ಸರ್ವರ್ ಮರುಪ್ರಾರಂಭವಾದಾಗ ಮಾದರಿ ಡೇಟಾ ಅಳಿಯುತ್ತದೆ.",emptyBookings:"ಇನ್ನೂ ಮಾದರಿ ಬುಕಿಂಗ್‌ಗಳಿಲ್ಲ. ರಚಿಸಲು ಹೋಟೆಲ್‌ನಲ್ಲಿ ಮುಂಗಡ ಬುಕಿಂಗ್ ಆಯ್ಕೆಮಾಡಿ.",
            morePersonal:"ಇನ್ನಷ್ಟು ವೈಯಕ್ತಿಕ",howTitle:"ಉತ್ತಮ ವಸತಿ. ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ.",step1Title:"ನಿಮಗೆ ಮುಖ್ಯವಾದುದನ್ನು ತಿಳಿಸಿ",step1Text:"ನಿಮ್ಮ ನಗರ, ಬಜೆಟ್ ಮತ್ತು ಅಗತ್ಯ ಸೌಕರ್ಯಗಳು.",step2Title:"ಉತ್ತಮ ಹೊಂದಾಣಿಕೆಗಳನ್ನು ನೋಡಿ",step2Text:"ನಿಮ್ಮ ಆಯ್ಕೆಗಳು ಮತ್ತು ಅತಿಥಿ ರೇಟಿಂಗ್ ಆಧರಿಸಿ ವಸತಿಗಳನ್ನು ವಿಂಗಡಿಸುತ್ತೇವೆ.",step3Title:"ನಿಮ್ಮದಾಗಿಸಿಕೊಳ್ಳಿ",step3Text:"ಮೆಚ್ಚಿನದನ್ನು ಉಳಿಸಿ, ವಿವರಗಳನ್ನು ನೋಡಿ ಅಥವಾ ಮುಂಗಡ ಬುಕಿಂಗ್ ವಿನಂತಿಸಿ.",recommendationNote:"ಹೊಂದಾಣಿಕೆ ಅಂಕಗಳನ್ನು ಸರಳ ನಿಯಮಗಳಿಂದ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ; ತರಬೇತಿ ಪಡೆದ ಯಂತ್ರ ಕಲಿಕೆಯ ಮಾದರಿಯಲ್ಲ.",footerText:"ನಿಮ್ಮ ಮುಂದಿನ ಮೆಚ್ಚಿನ ಸ್ಥಳವನ್ನು ಹುಡುಕಲು.",
            closeDetails:"ಹೋಟೆಲ್ ವಿವರಗಳನ್ನು ಮುಚ್ಚಿ",oneStep:"ಇನ್ನೊಂದು ಹೆಜ್ಜೆ",requestBooking:"ಮುಂಗಡ ಬುಕಿಂಗ್ ವಿನಂತಿಸಿ",bookingProjectNotice:"ಯೋಜನೆಯ ಪ್ರದರ್ಶನ ಮಾತ್ರ. ನಿಜವಾದ ಹೋಟೆಲ್ ಬುಕಿಂಗ್ ಅಥವಾ ಪಾವತಿ ಆಗುವುದಿಲ್ಲ.",fullName:"ಪೂರ್ಣ ಹೆಸರು",phoneNumber:"ದೂರವಾಣಿ ಸಂಖ್ಯೆ",emailAddress:"ಇಮೇಲ್ ವಿಳಾಸ",optional:"ಐಚ್ಛಿಕ",checkIn:"ಚೆಕ್-ಇನ್",checkOut:"ಚೆಕ್-ಔಟ್",guests:"ಅತಿಥಿಗಳು",guest:"ಅತಿಥಿ",room:"ಕೊಠಡಿ",rooms:"ಕೊಠಡಿಗಳು",reviewEstimate:"ಅಂದಾಜು ಪರಿಶೀಲಿಸಿ",confirmBooking:"ಮಾದರಿ ಬುಕಿಂಗ್ ದೃಢೀಕರಿಸಿ",bookingConfirmed:"ಮಾದರಿ ಬುಕಿಂಗ್ ದೃಢವಾಗಿದೆ",estimatedTotal:"ಅಂದಾಜು ಒಟ್ಟು",cancellationPolicy:"ರದ್ದತಿ ನೀತಿ",viewBookings:"ನನ್ನ ಬುಕಿಂಗ್‌ಗಳನ್ನು ನೋಡಿ",
            viewDetails:"ವಿವರಗಳು",preBook:"ಮುಂಗಡ ಬುಕಿಂಗ್",compareSafety:"ಸುರಕ್ಷತೆ ಹೋಲಿಸಿ",selectedSafety:"ಸುರಕ್ಷತೆ ಹೋಲಿಕೆಗೆ ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ",saveHotel:"ಹೋಟೆಲ್ ಉಳಿಸಿ",removeSavedHotel:"ಉಳಿಸಿದ ಹೋಟೆಲ್ ತೆಗೆದುಹಾಕಿ",yourMatch:"ನಿಮ್ಮ ಹೊಂದಾಣಿಕೆ",perNightSample:"ಪ್ರತಿ ರಾತ್ರಿ · ಮಾದರಿ ಬೆಲೆ",noSaved:"ಇನ್ನೂ ಉಳಿಸಿದ ವಸತಿಗಳಿಲ್ಲ.",saveHint:"ಹೋಟೆಲ್ ಕಾರ್ಡ್‌ನ ಹೃದಯ ಚಿಹ್ನೆ ಒತ್ತಿ ಉಳಿಸಿ.",noMatch:"ಹೊಂದಾಣಿಕೆ ಕಂಡುಬಂದಿಲ್ಲ.",noMatchHint:"ಹೆಚ್ಚಿನ ಬಜೆಟ್, ಕಡಿಮೆ ಸೌಲಭ್ಯಗಳು ಅಥವಾ ಬೇರೆ ನಗರ ಪ್ರಯತ್ನಿಸಿ.",stays:"ವಸತಿಗಳು",stay:"ವಸತಿ",safetyInfo:"ಸುರಕ್ಷತಾ ಮಾಹಿತಿ",listed:"ಮಾದರಿ ಡೇಟಾದಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ",notListed:"ಮಾದರಿ ಡೇಟಾದಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿಲ್ಲ",safetyNotice:"ಸುರಕ್ಷತಾ ಮಾಹಿತಿ ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸುರಕ್ಷತೆಯ ಖಾತರಿ ನೀಡುವುದಿಲ್ಲ.",contactNotVerified:"ಮಾದರಿ ಸಂಪರ್ಕ ಮಾತ್ರ (ಪರಿಶೀಲಿಸಿಲ್ಲ):",samplePrice:"ಮಾದರಿ ಬೆಲೆ:",requestPreBooking:"ಮುಂಗಡ ಬುಕಿಂಗ್ ವಿನಂತಿಸಿ",
            loadingDetails:"ಹೋಟೆಲ್ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…",loadingBookings:"ನಿಮ್ಮ ಮಾದರಿ ಬುಕಿಂಗ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…",bookingId:"ಬುಕಿಂಗ್ ಐಡಿ",bookingRecorded:"ಮಾದರಿ ಬುಕಿಂಗ್ ದಾಖಲಿಸಲಾಗಿದೆ.",noRealBooking:"ನಿಜವಾದ ಹೋಟೆಲ್ ಬುಕಿಂಗ್ ಅಥವಾ ಪಾವತಿ ಮಾಡಲಾಗಿಲ್ಲ.",noRealReservation:"ಯೋಜನೆಯ ಪ್ರದರ್ಶನ ಮಾತ್ರ; ನಿಜವಾದ ಬುಕಿಂಗ್ ಅಥವಾ ಪಾವತಿ ಇಲ್ಲ.",guestLabel:"ಅತಿಥಿ",phoneLabel:"ದೂರವಾಣಿ",datesLabel:"ದಿನಾಂಕಗಳು",guestsRooms:"ಅತಿಥಿಗಳು / ಕೊಠಡಿಗಳು",totalLabel:"ಅಂದಾಜು ಒಟ್ಟು",statusLabel:"ಸ್ಥಿತಿ",cancellationCharge:"ಮಾದರಿ ರದ್ದತಿ ಶುಲ್ಕ",cancellationNote:"ಪ್ರದರ್ಶನ ಮಾತ್ರ: ಇದು ನಿಜವಾದ ಬುಕಿಂಗ್, ಶುಲ್ಕ ಅಥವಾ ಮರುಪಾವತಿ ಅಲ್ಲ.",viewBookingDetails:"ಬುಕಿಂಗ್ ವಿವರಗಳನ್ನು ನೋಡಿ",hideBookingDetails:"ಬುಕಿಂಗ್ ವಿವರಗಳನ್ನು ಮರೆಮಾಡಿ",reviewCancellation:"ರದ್ದತಿ ಪರಿಶೀಲಿಸಿ",checkingCancellation:"ಮಾದರಿ ರದ್ದತಿ ನೀತಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…",applicableCharge:"ಅನ್ವಯಿಸುವ ಮಾದರಿ ರದ್ದತಿ ಶುಲ್ಕ:",confirmCancellation:"ಮಾದರಿ ರದ್ದತಿ ದೃಢೀಕರಿಸಿ",keepBooking:"ಬುಕಿಂಗ್ ಉಳಿಸಿ",bookingCancelled:"ಮಾದರಿ ಬುಕಿಂಗ್ {id} ರದ್ದಾಗಿದೆ.",noRefund:"ನಿಜವಾದ ಮರುಪಾವತಿ ಮಾಡಲಾಗಿಲ್ಲ.",
            processing:"ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಸಂಸ್ಕರಿಸಲಾಗುತ್ತಿದೆ…",readAloud:"ಜೋರಾಗಿ ಓದಿ",viewTheseHotels:"ಈ ಹೋಟೆಲ್‌ಗಳನ್ನು ನೋಡಿ",chatTry:"“ಗೋವಾದಲ್ಲಿ 10000 ಒಳಗೆ ಈಜುಕೊಳದೊಂದಿಗೆ” ಪ್ರಯತ್ನಿಸಿ",chatAria:"ಹೋಟೆಲ್ ಸಹಾಯಕರಿಗೆ ಸಂದೇಶ",voiceAria:"ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಪ್ರಾರಂಭಿಸಿ",sendMessage:"ಸಂದೇಶ ಕಳುಹಿಸಿ",assistantName:"ಸ್ಟೇವೈಸ್ ಸಹಾಯಕ",assistantNote:"ನಿಯಮ ಆಧಾರಿತ ಮಾದರಿ · ತರಬೇತಿ ಪಡೆದ AI ಅಲ್ಲ",assistantWelcome:"ನಮಸ್ಕಾರ! ನಗರ, ಬಜೆಟ್ ಅಥವಾ ಸೌಲಭ್ಯಗಳ ಆಧಾರದ ಮೇಲೆ ಹೋಟೆಲ್‌ಗಳನ್ನು ಹುಡುಕಿ. ಬುಕಿಂಗ್, ರದ್ದತಿ ಮತ್ತು ಸುರಕ್ಷತೆ ಬಗ್ಗೆ ಕೇಳಬಹುದು. ನಾನು ಸರಳ ನಿಯಮಗಳನ್ನು ಬಳಸುತ್ತೇನೆ.",listening:"ಕೇಳುತ್ತಿದ್ದೇನೆ… ಈಗ ಮಾತನಾಡಿ.",voiceCaptured:"ಧ್ವನಿ ದಾಖಲಿಸಲಾಗಿದೆ. ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕಳುಹಿಸಿ.",speechUnsupported:"ಇಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಿಲ್ಲ. ಟೈಪ್ ಮಾಡಿ ಮಾತನಾಡಬಹುದು.",voiceUnavailable:"ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ; ಬದಲಿಗೆ ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ",micDenied:"ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ.",speechBlocked:"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಟೈಪ್ ಮಾಡಬಹುದು.",noMicrophone:"ಮೈಕ್ರೊಫೋನ್ ಲಭ್ಯವಿಲ್ಲ. ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",noSpeech:"ಮಾತು ಪತ್ತೆಯಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",speechNetwork:"ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಗೆ ಸಂಪರ್ಕ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",voiceStopped:"ಧ್ವನಿ ಇನ್‌ಪುಟ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",unsupportedPlayback:"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದು ಲಭ್ಯವಿಲ್ಲ. ಮೇಲಿನ ಉತ್ತರ ಓದಬಹುದು.",reading:"ಉತ್ತರವನ್ನು ಜೋರಾಗಿ ಓದುತ್ತಿದೆ…",speechPlaybackError:"ಧ್ವನಿ ಓದಿನಲ್ಲಿ ದೋಷ. ಮೇಲಿನ ಉತ್ತರ ಓದಬಹುದು.",voiceEnded:"ಪೂರ್ಣ ವಾಕ್ಯವಿಲ್ಲದೆ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಮುಗಿದಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",microphoneRequest:"ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಕೇಳಲಾಗುತ್ತಿದೆ…",waitAssistant:"ಸಹಾಯಕ ಪ್ರಕ್ರಿಯೆ ಮುಗಿಯುವವರೆಗೆ ಕಾಯಿರಿ.",closeAssistant:"ಸಹಾಯಕವನ್ನು ಮುಚ್ಚಿ",assistantMatches:"ಸಹಾಯಕನ ಹೋಟೆಲ್ ಸಲಹೆಗಳು",requestFailed:"ವಿನಂತಿ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ.",serverUnavailable:"ಹೋಟೆಲ್ ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",chatUnavailable:"ಹೋಟೆಲ್ ಸೇವೆಗೆ ಸಹಾಯಕ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",savedFailed:"ಮೆಚ್ಚಿನವುಗಳನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆ ಪರಿಶೀಲಿಸಿ.",            categoryBudget:"ಬಜೆಟ್ ವಸತಿ",categoryAffordable:"ಕೈಗೆಟುಕುವ ವಸತಿ",categoryMid:"ಮಧ್ಯಮ ಶ್ರೇಣಿ ವಸತಿ",categoryPremium:"ಪ್ರೀಮಿಯಂ ವಸತಿ",categoryLuxury:"ಐಷಾರಾಮಿ ವಸತಿ",
            chatResultPrefix:"{city}ನಲ್ಲಿ {count} ಮಾದರಿ ಹೋಟೆಲ್‌ಗಳು ಕಂಡುಬಂದಿವೆ:",chatNoResults:"{city}ನಲ್ಲಿ ಈ ಆಯ್ಕೆಗಳಿಗೆ ಹೊಂದುವ ಮಾದರಿ ಹೋಟೆಲ್‌ಗಳು ಸಿಗಲಿಲ್ಲ. ಬಜೆಟ್ ಅಥವಾ ಆಯ್ಕೆಗಳನ್ನು ಬದಲಿಸಿ.",ratingOutOf:"5ರಲ್ಲಿ {rating} ರೇಟಿಂಗ್",perNightShort:"ಪ್ರತಿ ರಾತ್ರಿ",matchPercent:"{value}% ಹೊಂದಾಣಿಕೆ",cancellationPolicyText:"ಚೆಕ್-ಇನ್‌ಗೆ ಕನಿಷ್ಠ 7 ದಿನಗಳ ಮೊದಲು ರದ್ದು ಮಾಡಿದರೆ ಮಾದರಿ ಶುಲ್ಕವಿಲ್ಲ. ನಂತರ ರದ್ದು ಮಾಡಿದರೆ ಅಂದಾಜು ಮೊತ್ತದ 20% ಶುಲ್ಕ. ನಿಜವಾದ ಪಾವತಿ ಅಥವಾ ಮರುಪಾವತಿ ಇಲ್ಲ.",requestError:"ವಿನಂತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲಾಗಲಿಲ್ಲ.",invalidDateError:"ಚೆಕ್-ಇನ್ ಮತ್ತು ಚೆಕ್-ಔಟ್‌ಗೆ ಸರಿಯಾದ ದಿನಾಂಕಗಳನ್ನು ನಮೂದಿಸಿ.",pastDateError:"ಚೆಕ್-ಇன் ಭವಿಷ್ಯದ ದಿನಾಂಕವಾಗಿರಬೇಕು.",checkoutError:"ಚೆಕ್-ಔட் ಚೆಕ್-ಇನ್ ನಂತರದ ದಿನವಾಗಿರಬೇಕು.",genericError:"ದೋಷ ಸಂಭವಿಸಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
        },
        hi: {
            language:"भाषा",discover:"खोजें",saved:"सहेजे गए",myBookings:"मेरी बुकिंग",findStay:"ठहरने की जगह खोजें",
            heroEyebrow:"यात्रा का बेहतर तरीका",heroTitle:"अपने जैसा ठहराव खोजें।",heroCopy:"आपकी यात्रा के लिए सोच-समझकर चुनी गई जगहें।",heroNote:"बिना अंतहीन खोज के, आपके लिए खास सुझाव।",heroCaption:"जहाँ थोड़ा ठहरना अच्छा लगे",heroStamp:"आपका अगला अध्याय",
            tripEyebrow:"आपकी यात्रा, आपके तरीके से",tripTitle:"अब कहाँ चलें?",tripAside:"कुछ जानकारी हमें आपके लिए सही जगह खोजने में मदद करेगी।",destination:"गंतव्य",budget:"अधिकतम बजट",perNight:"प्रति रात",anyBudget:"कोई भी बजट",findMyStay:"मेरी जगह खोजें",extras:"कुछ अतिरिक्त सुविधाएँ",wifi:"वाई-फ़ाई",pool:"स्विमिंग पूल",breakfast:"मुफ़्त नाश्ता",parking:"पार्किंग",womenFriendly:"महिलाओं के अनुकूल डेमो विकल्प",nearby:"आस-पास के होटल खोजें",
            defaultResultsEyebrow:"कुछ पसंदीदा जगहें",defaultResultsTitle:"आपकी यात्रा के लिए",sortBy:"क्रम",recommended:"सुझाए गए",lowestPrice:"सबसे कम कीमत",highestRating:"सबसे अच्छी रेटिंग",demoDisclaimer:"केवल प्रदर्शन डेटा: होटल के नाम, कीमतें, रेटिंग, संपर्क, सुविधाएँ और सुरक्षा विवरण उदाहरण हैं, सत्यापित जानकारी नहीं।",
            transparency:"पारदर्शिता पहले",safetyTitle:"सूचीबद्ध सुरक्षा सुविधाओं की तुलना करें",safetySummary:"तुलना के लिए होटल कार्ड पर “सुरक्षा की तुलना” चुनें।",safetyDisclaimer:"इस परियोजना की सुरक्षा जानकारी उदाहरण मात्र है, स्वतंत्र रूप से सत्यापित नहीं। विवरण सीधे होटल से जाँचें। सूचीबद्ध सुविधाएँ व्यक्तिगत सुरक्षा की गारंटी नहीं देतीं।",noHotelsSelected:"कोई होटल नहीं चुना गया। अधिकतम तीन उदाहरणों की तुलना कर सकते हैं।",feature:"सुविधा",remove:"हटाएँ",listedDemo:"डेमो डेटा में सूचीबद्ध",notListedDemo:"डेमो डेटा में सूचीबद्ध नहीं",
            indiaContacts:"भारत · सामान्य संपर्क",urgentHelp:"तत्काल सहायता चाहिए?",emergency:"आपातकालीन सहायता",womenHelpline:"महिला हेल्पलाइन",emergencyDisclaimer:"आपातकालीन नंबर और उपलब्धता बदल सकती है। स्थानीय संपर्क की पुष्टि करें; यह डेमो आपातकालीन सेवा नहीं है।",demoRequests:"आपकी डेमो अनुरोध",refreshBookings:"बुकिंग रीफ़्रेश करें",bookingDisclaimer:"यहाँ केवल इस सर्वर सत्र में किए गए प्री-बुकिंग दिखते हैं। सर्वर रीस्टार्ट होने पर डेमो डेटा मिट जाता है।",emptyBookings:"अभी कोई डेमो बुकिंग नहीं। बनाने के लिए होटल पर प्री-बुक चुनें।",
            morePersonal:"थोड़ा और व्यक्तिगत",howTitle:"अच्छा ठहराव। बेहतर मेल।",step1Title:"बताएँ क्या ज़रूरी है",step1Text:"आपका शहर, बजट और ज़रूरी आरामदायक सुविधाएँ।",step2Title:"सबसे अच्छे विकल्प देखें",step2Text:"हम आपकी पसंद और अतिथि रेटिंग के आधार पर ठहराव क्रमबद्ध करते हैं।",step3Title:"अपना बनाएँ",step3Text:"पसंदीदा सहेजें, विवरण देखें या प्री-बुकिंग अनुरोध भेजें।",recommendationNote:"मिलान स्कोर सरल भारित नियमों से बनते हैं, प्रशिक्षित मशीन-लर्निंग मॉडल से नहीं।",footerText:"आपकी अगली पसंदीदा जगह खोजने के लिए।",
            closeDetails:"होटल विवरण बंद करें",oneStep:"एक कदम और",requestBooking:"प्री-बुकिंग का अनुरोध",bookingProjectNotice:"केवल परियोजना प्रदर्शन। इससे वास्तविक होटल आरक्षण या भुगतान नहीं होगा।",fullName:"पूरा नाम",phoneNumber:"फ़ोन नंबर",emailAddress:"ईमेल पता",optional:"वैकल्पिक",checkIn:"चेक-इन",checkOut:"चेक-आउट",guests:"अतिथि",guest:"अतिथि",room:"कमरा",rooms:"कमरे",reviewEstimate:"अनुमान देखें",confirmBooking:"डेमो बुकिंग की पुष्टि करें",bookingConfirmed:"डेमो बुकिंग की पुष्टि हुई",estimatedTotal:"अनुमानित कुल",cancellationPolicy:"रद्दीकरण नीति",viewBookings:"मेरी बुकिंग देखें",
            viewDetails:"विवरण",preBook:"प्री-बुक",compareSafety:"सुरक्षा की तुलना",selectedSafety:"सुरक्षा तुलना के लिए चुना गया",saveHotel:"होटल सहेजें",removeSavedHotel:"सहेजा होटल हटाएँ",yourMatch:"आपका मेल",perNightSample:"प्रति रात · नमूना कीमत",noSaved:"अभी कोई ठहराव सहेजा नहीं।",saveHint:"होटल कार्ड पर दिल दबाएँ, वह यहाँ दिखेगा।",noMatch:"कोई मेल नहीं मिला।",noMatchHint:"अधिक बजट, कम सुविधाएँ या दूसरा शहर आज़माएँ।",stays:"ठहराव",stay:"ठहराव",safetyInfo:"सुरक्षा जानकारी",listed:"डेमो डेटा में सूचीबद्ध",notListed:"डेमो डेटा में सूचीबद्ध नहीं",safetyNotice:"सुरक्षा जानकारी स्वतंत्र रूप से सत्यापित नहीं है और व्यक्तिगत सुरक्षा की गारंटी नहीं देती।",contactNotVerified:"केवल डेमो संपर्क (सत्यापित नहीं):",samplePrice:"नमूना कीमत:",requestPreBooking:"प्री-बुकिंग का अनुरोध",
            loadingDetails:"होटल विवरण लोड हो रहे हैं…",loadingBookings:"आपकी डेमो बुकिंग लोड हो रही हैं…",bookingId:"बुकिंग आईडी",bookingRecorded:"डेमो बुकिंग दर्ज हुई।",noRealBooking:"कोई वास्तविक होटल आरक्षण या भुगतान नहीं हुआ।",noRealReservation:"केवल परियोजना प्रदर्शन; वास्तविक आरक्षण या भुगतान नहीं।",guestLabel:"अतिथि",phoneLabel:"फ़ोन",datesLabel:"तारीखें",guestsRooms:"अतिथि / कमरे",totalLabel:"अनुमानित कुल",statusLabel:"स्थिति",cancellationCharge:"डेमो रद्दीकरण शुल्क",cancellationNote:"केवल प्रदर्शन: यह वास्तविक आरक्षण, शुल्क या धनवापसी नहीं है।",viewBookingDetails:"बुकिंग विवरण देखें",hideBookingDetails:"बुकिंग विवरण छिपाएँ",reviewCancellation:"रद्दीकरण देखें",checkingCancellation:"डेमो रद्दीकरण नीति जाँची जा रही है…",applicableCharge:"लागू डेमो रद्दीकरण शुल्क:",confirmCancellation:"डेमो रद्दीकरण की पुष्टि करें",keepBooking:"बुकिंग रखें",bookingCancelled:"डेमो बुकिंग {id} रद्द हुई।",noRefund:"कोई वास्तविक धनवापसी नहीं हुई।",
            processing:"आपका संदेश संसाधित हो रहा है…",readAloud:"ज़ोर से पढ़ें",viewTheseHotels:"ये होटल देखें",chatTry:"“गोवा में 10000 से कम में पूल सहित” पूछें",chatAria:"होटल सहायक को संदेश",voiceAria:"आवाज़ इनपुट शुरू करें",sendMessage:"संदेश भेजें",assistantName:"स्टे-वाइज़ सहायक",assistantNote:"नियम-आधारित डेमो · प्रशिक्षित AI नहीं",assistantWelcome:"नमस्ते! शहर, बजट या सुविधाओं से होटल खोजें, या बुकिंग, रद्दीकरण और सुरक्षा पूछें। मैं सरल नियमों का उपयोग करता हूँ।",listening:"सुन रहा हूँ… बोलें।",voiceCaptured:"आवाज़ दर्ज हुई। जाँचें या भेजें।",speechUnsupported:"यहाँ आवाज़ इनपुट उपलब्ध नहीं। आप टाइप कर सकते हैं।",voiceUnavailable:"आवाज़ इनपुट उपलब्ध नहीं; संदेश टाइप करें",micDenied:"माइक्रोफ़ोन अनुमति अस्वीकृत। अनुमति दें या संदेश टाइप करें।",speechBlocked:"इस ब्राउज़र में आवाज़ पहचान बंद है। आप टाइप कर सकते हैं।",noMicrophone:"माइक्रोफ़ोन उपलब्ध नहीं। जोड़ें या टाइप करें।",noSpeech:"आवाज़ नहीं मिली। फिर कोशिश करें या टाइप करें।",speechNetwork:"आवाज़ पहचान से जुड़ नहीं सका। कनेक्शन जाँचें या टाइप करें।",voiceStopped:"आवाज़ इनपुट रुक गया। फिर कोशिश करें या टाइप करें।",unsupportedPlayback:"इस ब्राउज़र में बोलकर पढ़ना उपलब्ध नहीं। ऊपर का उत्तर पढ़ें।",reading:"उत्तर ज़ोर से पढ़ा जा रहा है…",speechPlaybackError:"आवाज़ पढ़ने में त्रुटि। ऊपर का उत्तर पढ़ें।",voiceEnded:"पूरा वाक्य मिले बिना आवाज़ इनपुट समाप्त हुआ। फिर कोशिश करें या टाइप करें।",microphoneRequest:"माइक्रोफ़ोन अनुमति माँगी जा रही है…",waitAssistant:"सहायक के पूरा करने तक प्रतीक्षा करें।",closeAssistant:"सहायक बंद करें",assistantMatches:"सहायक के होटल सुझाव",requestFailed:"अनुरोध पूरा नहीं हो सका।",serverUnavailable:"होटल सर्वर से जुड़ नहीं सका।",chatUnavailable:"सहायक होटल सेवा से जुड़ नहीं सका।",savedFailed:"पसंदीदा सहेजे नहीं जा सके। ब्राउज़र संग्रहण जाँचें।",categoryBudget:"बजट ठहराव",categoryAffordable:"किफ़ायती ठहराव",categoryMid:"मध्यम श्रेणी",categoryPremium:"प्रीमियम ठहराव",categoryLuxury:"लक्ज़री ठहराव",
            chatResultPrefix:"{city} में {count} डेमो होटल मिले:",chatNoResults:"{city} में इन फ़िल्टर से मेल खाते होटल नहीं मिले। बजट या पसंद बदलकर देखें।",ratingOutOf:"5 में से {rating} रेटिंग",perNightShort:"प्रति रात",matchPercent:"{value}% मेल",cancellationPolicyText:"चेक-इन से कम से कम 7 दिन पहले रद्द करने पर कोई डेमो शुल्क नहीं। बाद में अनुमानित कुल का 20% शुल्क। कोई वास्तविक भुगतान या धनवापसी नहीं।",invalidDateError:"चेक-इन और चेक-आउट की सही तारीखें दर्ज करें।",pastDateError:"चेक-इन भविष्य की तारीख होनी चाहिए।",checkoutError:"चेक-आउट, चेक-इन के बाद होना चाहिए।",genericError:"कुछ गलत हुआ। फिर कोशिश करें।"
        }
    };

    const moreLanguages = {
        te: ["భాష","అన్వేషించండి","సేవ్ చేసినవి","నా బుకింగ్‌లు","బసను కనుగొనండి","మీకు సరిపోయే బసను కనుగొనండి.","మీ ప్రయాణానికి ఆలోచనాత్మక సూచనలు.","గమ్యస్థానం","గరిష్ఠ బడ్జెట్","ప్రతి రాత్రికి","ఏ బడ్జెట్ అయినా","నా బసను కనుగొనండి","అదనపు సౌకర్యాలు","ఈత కొలను","ఉచిత అల్పాహారం","పార్కింగ్","దగ్గరలోని హోటళ్లను కనుగొనండి","సిఫార్సు చేయబడినవి","అత్యల్ప ధర","అత్యధిక రేటింగ్","ప్రదర్శన డేటా మాత్రమే; వివరాలు ధృవీకరించబడలేదు.","భద్రతా వివరాలను పోల్చండి","నా బుకింగ్‌లు","బుకింగ్‌లను రిఫ్రెష్ చేయండి","ఇంకా డెమో బుకింగ్‌లు లేవు.","పూర్తి పేరు","ఫోన్ నంబర్","ఇమెయిల్ చిరునామా","చెక్-ఇన్","చెక్-అవుట్","అతిథులు","గదులు","అంచనాను సమీక్షించండి","డెమో బుకింగ్‌ను నిర్ధారించండి","వివరాలు","ముందస్తు బుకింగ్","భద్రతను పోల్చండి","చదివి వినిపించండి","ఈ హోటళ్లను చూడండి","సందేశం పంపండి","వింటున్నాను… మాట్లాడండి.","సందేశాన్ని ప్రాసెస్ చేస్తోంది…","వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు; టైప్ చేయండి","డెమో డేటాలో ఉంది","డెమో డేటాలో లేదు","వసతి","సౌకర్యం","తీసివేయండి","సహాయకుడిని మూసివేయండి"],
        ta: ["மொழி","கண்டறிய","சேமித்தவை","என் முன்பதிவுகள்","தங்குமிடத்தைத் தேடுங்கள்","உங்களுக்குப் பொருத்தமான தங்குமிடத்தைக் கண்டறியுங்கள்.","உங்கள் பயணத்திற்கான பரிந்துரைகள்.","இலக்கு","அதிகபட்ச பட்ஜெட்","ஒரு இரவுக்கு","எந்த பட்ஜெட்டும்","எனக்கான தங்குமிடத்தைத் தேடு","கூடுதல் வசதிகள்","நீச்சல் குளம்","இலவச காலை உணவு","வாகன நிறுத்தம்","அருகிலுள்ள ஹோட்டல்களைத் தேடு","பரிந்துரைக்கப்பட்டது","குறைந்த விலை","அதிக மதிப்பீடு","காட்சி தரவு மட்டுமே; விவரங்கள் சரிபார்க்கப்படவில்லை.","பாதுகாப்பு அம்சங்களை ஒப்பிடு","என் முன்பதிவுகள்","முன்பதிவுகளைப் புதுப்பி","இன்னும் மாதிரி முன்பதிவுகள் இல்லை.","முழுப் பெயர்","தொலைபேசி எண்","மின்னஞ்சல் முகவரி","வருகை","புறப்பாடு","விருந்தினர்கள்","அறைகள்","மதிப்பீட்டைச் சரிபார்","மாதிரி முன்பதிவை உறுதிசெய்","விவரங்கள்","முன்பதிவு","பாதுகாப்பை ஒப்பிடு","சத்தமாக வாசி","இந்த ஹோட்டல்களைப் பார்","செய்தியை அனுப்பு","கேட்கிறேன்… பேசுங்கள்.","செய்தி செயலாக்கப்படுகிறது…","குரல் உள்ளீடு இல்லை; தட்டச்சு செய்யுங்கள்","மாதிரி தரவில் பட்டியலிடப்பட்டுள்ளது","மாதிரி தரவில் பட்டியலிடப்படவில்லை","தங்குமிடங்கள்","வசதி","நீக்கு","உதவியாளரை மூடு"],
        ml: ["ഭാഷ","കണ്ടെത്തുക","സേവ് ചെയ്തവ","എന്റെ ബുക്കിങ്ങുകൾ","താമസം കണ്ടെത്തുക","നിങ്ങൾക്ക് അനുയോജ്യമായ താമസം കണ്ടെത്തൂ.","യാത്രയ്ക്കായി ശ്രദ്ധാപൂർവമുള്ള നിർദേശങ്ങൾ.","ലക്ഷ്യസ്ഥലം","പരമാവധി ബജറ്റ്","ഒരു രാത്രിക്ക്","ഏത് ബജറ്റും","എന്റെ താമസം കണ്ടെത്തുക","കൂടുതൽ സൗകര്യങ്ങൾ","നീന്തൽക്കുളം","സൗജന്യ പ്രഭാതഭക്ഷണം","പാർക്കിംഗ്","സമീപ ഹോട്ടലുകൾ കണ്ടെത്തുക","ശുപാർശ ചെയ്തത്","ഏറ്റവും കുറഞ്ഞ വില","ഏറ്റവും ഉയർന്ന റേറ്റിംഗ്","ഡെമോ ഡാറ്റ മാത്രം; വിവരങ്ങൾ സ്ഥിരീകരിച്ചതല്ല.","സുരക്ഷാ സൗകര്യങ്ങൾ താരതമ്യം ചെയ്യുക","എന്റെ ബുക്കിങ്ങുകൾ","ബുക്കിങ്ങുകൾ പുതുക്കുക","ഡെമോ ബുക്കിങ്ങുകൾ ഇതുവരെ ഇല്ല.","പൂർണ്ണ പേര്","ഫോൺ നമ്പർ","ഇമെയിൽ വിലാസം","ചെക്ക്-ഇൻ","ചെക്ക്-ഔട്ട്","അതിഥികൾ","മുറികൾ","എസ്റ്റിമേറ്റ് പരിശോധിക്കുക","ഡെമോ ബുക്കിംഗ് സ്ഥിരീകരിക്കുക","വിശദാംശങ്ങൾ","മുൻകൂർ ബുക്കിംഗ്","സുരക്ഷ താരതമ്യം","ഉച്ചത്തിൽ വായിക്കുക","ഈ ഹോട്ടലുകൾ കാണുക","സന്ദേശം അയയ്ക്കുക","കേൾക്കുന്നു… സംസാരിക്കൂ.","സന്ദേശം പ്രോസസ്സ് ചെയ്യുന്നു…","വോയ്സ് ഇൻപുട്ട് ലഭ്യമല്ല; ടൈപ്പ് ചെയ്യുക","ഡെമോ ഡാറ്റയിൽ പട്ടികപ്പെടുത്തിയിരിക്കുന്നു","ഡെമോ ഡാറ്റയിൽ പട്ടികപ്പെടുത്തിയിട്ടില്ല","താമസങ്ങൾ","സൗകര്യം","നീക്കം ചെയ്യുക","സഹായിയെ അടയ്ക്കുക"],
        mr: ["भाषा","शोधा","जतन केलेले","माझी बुकिंग","राहण्याची जागा शोधा","तुमच्यासाठी योग्य जागा शोधा.","तुमच्या प्रवासासाठी विचारपूर्वक सूचना.","गंतव्यस्थान","कमाल बजेट","प्रति रात्र","कोणतेही बजेट","माझी जागा शोधा","अतिरिक्त सुविधा","जलतरण तलाव","मोफत नाश्ता","पार्किंग","जवळची हॉटेल्स शोधा","शिफारस केलेले","सर्वात कमी किंमत","सर्वोच्च रेटिंग","फक्त प्रात्यक्षिक डेटा; तपशील सत्यापित नाहीत.","सुरक्षा सुविधांची तुलना करा","माझी बुकिंग","बुकिंग रीफ्रेश करा","अजून डेमो बुकिंग नाही.","पूर्ण नाव","फोन नंबर","ईमेल पत्ता","चेक-इन","चेक-आउट","पाहुणे","खोल्या","अंदाज तपासा","डेमो बुकिंग निश्चित करा","तपशील","आगाऊ बुकिंग","सुरक्षेची तुलना","मोठ्याने वाचा","ही हॉटेल्स पहा","संदेश पाठवा","ऐकत आहे… बोला.","संदेश प्रक्रिया होत आहे…","आवाज उपलब्ध नाही; टाइप करा","डेमो डेटामध्ये सूचीबद्ध","डेमो डेटामध्ये सूचीबद्ध नाही","राहण्याची ठिकाणे","सुविधा","काढा","सहाय्यक बंद करा"],
        bn: ["ভাষা","খুঁজুন","সংরক্ষিত","আমার বুকিং","থাকার জায়গা খুঁজুন","আপনার উপযুক্ত থাকার জায়গা খুঁজুন।","আপনার ভ্রমণের জন্য ভেবেচিন্তে সুপারিশ।","গন্তব্য","সর্বোচ্চ বাজেট","প্রতি রাত","যেকোনো বাজেট","আমার থাকার জায়গা খুঁজুন","অতিরিক্ত সুবিধা","সুইমিং পুল","বিনামূল্যে প্রাতরাশ","পার্কিং","কাছাকাছি হোটেল খুঁজুন","প্রস্তাবিত","সর্বনিম্ন দাম","সর্বোচ্চ রেটিং","শুধু প্রদর্শনী তথ্য; বিবরণ যাচাই করা নয়।","তালিকাভুক্ত নিরাপত্তা সুবিধা তুলনা করুন","আমার বুকিং","বুকিং রিফ্রেশ করুন","এখনও কোনো ডেমো বুকিং নেই।","পুরো নাম","ফোন নম্বর","ইমেল ঠিকানা","চেক-ইন","চেক-আউট","অতিথি","ঘর","আনুমানিক হিসাব দেখুন","ডেমো বুকিং নিশ্চিত করুন","বিস্তারিত","আগাম বুকিং","নিরাপত্তা তুলনা","জোরে পড়ুন","এই হোটেলগুলি দেখুন","বার্তা পাঠান","শুনছি… বলুন।","বার্তা প্রক্রিয়া হচ্ছে…","ভয়েস ইনপুট নেই; টাইপ করুন","ডেমো তথ্যে তালিকাভুক্ত","ডেমো তথ্যে তালিকাভুক্ত নয়","থাকার জায়গা","সুবিধা","সরান","সহকারী বন্ধ করুন"],
        gu: ["ભાષા","શોધો","સાચવેલ","મારી બુકિંગ","રહેવાની જગ્યા શોધો","તમારા માટે યોગ્ય રહેવાની જગ્યા શોધો.","તમારી મુસાફરી માટે વિચારપૂર્વક ભલામણો.","ગંતવ્ય","મહત્તમ બજેટ","દર રાત્રિ","કોઈપણ બજેટ","મારી જગ્યા શોધો","વધારાની સુવિધાઓ","સ્વિમિંગ પૂલ","મફત નાસ્તો","પાર્કિંગ","નજીકની હોટેલ શોધો","ભલામણ કરેલ","સૌથી ઓછી કિંમત","સૌથી વધુ રેટિંગ","માત્ર પ્રદર્શન ડેટા; વિગતો ચકાસેલી નથી.","સૂચિબદ્ધ સલામતી સુવિધાઓની સરખામણી કરો","મારી બુકિંગ","બુકિંગ રિફ્રેશ કરો","હજુ કોઈ ડેમો બુકિંગ નથી.","પૂરું નામ","ફોન નંબર","ઇમેઇલ સરનામું","ચેક-ઇન","ચેક-આઉટ","મહેમાનો","રૂમ","અંદાજ તપાસો","ડેમો બુકિંગની પુષ્ટિ કરો","વિગતો","પ્રી-બુકિંગ","સલામતીની સરખામણી","મોટેથી વાંચો","આ હોટેલ જુઓ","સંદેશ મોકલો","સાંભળું છું… બોલો.","સંદેશ પ્રક્રિયા થઈ રહી છે…","વૉઇસ ઇનપુટ નથી; ટાઇપ કરો","ડેમો ડેટામાં સૂચિબદ્ધ","ડેમો ડેટામાં સૂચિબદ્ધ નથી","રહેવાની જગ્યાઓ","સુવિધા","દૂર કરો","સહાયક બંધ કરો"],
        pa: ["ਭਾਸ਼ਾ","ਖੋਜੋ","ਸੰਭਾਲੇ ਹੋਏ","ਮੇਰੀਆਂ ਬੁਕਿੰਗਾਂ","ਰਹਿਣ ਦੀ ਥਾਂ ਲੱਭੋ","ਆਪਣੇ ਲਈ ਢੁੱਕਵੀਂ ਥਾਂ ਲੱਭੋ।","ਤੁਹਾਡੀ ਯਾਤਰਾ ਲਈ ਸੋਚ-ਸਮਝ ਕੇ ਸੁਝਾਅ।","ਮੰਜ਼ਿਲ","ਵੱਧ ਤੋਂ ਵੱਧ ਬਜਟ","ਹਰ ਰਾਤ","ਕੋਈ ਵੀ ਬਜਟ","ਮੇਰੀ ਥਾਂ ਲੱਭੋ","ਵਾਧੂ ਸਹੂਲਤਾਂ","ਤੈਰਨ ਦਾ ਪੂਲ","ਮੁਫ਼ਤ ਨਾਸ਼ਤਾ","ਪਾਰਕਿੰਗ","ਨੇੜਲੇ ਹੋਟਲ ਲੱਭੋ","ਸਿਫ਼ਾਰਸ਼ੀ","ਸਭ ਤੋਂ ਘੱਟ ਕੀਮਤ","ਸਭ ਤੋਂ ਵੱਧ ਰੇਟਿੰਗ","ਸਿਰਫ਼ ਡੈਮੋ ਡਾਟਾ; ਵੇਰਵੇ ਤਸਦੀਕਸ਼ੁਦਾ ਨਹੀਂ।","ਸੂਚੀਬੱਧ ਸੁਰੱਖਿਆ ਸਹੂਲਤਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ","ਮੇਰੀਆਂ ਬੁਕਿੰਗਾਂ","ਬੁਕਿੰਗਾਂ ਤਾਜ਼ਾ ਕਰੋ","ਹਾਲੇ ਕੋਈ ਡੈਮੋ ਬੁਕਿੰਗ ਨਹੀਂ।","ਪੂਰਾ ਨਾਮ","ਫ਼ੋਨ ਨੰਬਰ","ਈਮੇਲ ਪਤਾ","ਚੈੱਕ-ਇਨ","ਚੈੱਕ-ਆਉਟ","ਮਹਿਮਾਨ","ਕਮਰੇ","ਅੰਦਾਜ਼ਾ ਵੇਖੋ","ਡੈਮੋ ਬੁਕਿੰਗ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ","ਵੇਰਵੇ","ਪ੍ਰੀ-ਬੁਕਿੰਗ","ਸੁਰੱਖਿਆ ਦੀ ਤੁਲਨਾ","ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਪੜ੍ਹੋ","ਇਹ ਹੋਟਲ ਵੇਖੋ","ਸੁਨੇਹਾ ਭੇਜੋ","ਸੁਣ ਰਿਹਾ ਹਾਂ… ਬੋਲੋ।","ਸੁਨੇਹਾ ਪ੍ਰਕਿਰਿਆ ਹੋ ਰਿਹਾ ਹੈ…","ਆਵਾਜ਼ ਇਨਪੁੱਟ ਨਹੀਂ; ਲਿਖੋ","ਡੈਮੋ ਡਾਟੇ ਵਿੱਚ ਦਰਜ","ਡੈਮੋ ਡਾਟੇ ਵਿੱਚ ਦਰਜ ਨਹੀਂ","ਠਹਿਰਨ ਦੀਆਂ ਥਾਵਾਂ","ਸਹੂਲਤ","ਹਟਾਓ","ਸਹਾਇਕ ਬੰਦ ਕਰੋ"]
    };

    const localizedCoreKeys = [
        "language", "discover", "saved", "myBookings", "findStay", "heroTitle", "heroCopy",
        "destination", "budget", "perNight", "anyBudget", "findMyStay", "extras", "pool",
        "breakfast", "parking", "nearby", "recommended", "lowestPrice", "highestRating",
        "demoDisclaimer", "safetyTitle", "demoRequests", "refreshBookings", "emptyBookings",
        "fullName", "phoneNumber", "emailAddress", "checkIn", "checkOut", "guests", "rooms",
        "reviewEstimate", "confirmBooking", "viewDetails", "preBook", "compareSafety", "readAloud",
        "viewTheseHotels", "sendMessage", "listening", "processing", "speechUnsupported",
        "listedDemo", "notListedDemo", "stays", "feature", "remove", "closeAssistant"
    ];
    for (const [language, words] of Object.entries(moreLanguages)) {
        translations[language] = { ...english };
        localizedCoreKeys.forEach((key, index) => {
            if (words[index]) {
                translations[language][key] = words[index];
            }
        });
    }

    const additionalChatText = {
        te: { chatResultPrefix:"{city}లో {count} డెమో హోటళ్లు కనుగొనబడ్డాయి:",chatNoResults:"{city}లో ఈ ఫిల్టర్‌లకు సరిపోయే హోటళ్లు లేవు. బడ్జెట్ లేదా ప్రాధాన్యతలను మార్చండి.",ratingOutOf:"5లో {rating} రేటింగ్",perNightShort:"ప్రతి రాత్రికి",matchPercent:"{value}% సరిపోలిక",cancellationPolicyText:"చెక్-ఇన్‌కు కనీసం 7 రోజుల ముందు రద్దు చేస్తే డెమో ఛార్జీ లేదు. తర్వాత రద్దుకు అంచనా మొత్తంలో 20% ఛార్జీ. నిజమైన చెల్లింపు లేదా రీఫండ్ లేదు."},
        ta: { chatResultPrefix:"{city} நகரில் {count} மாதிரி ஹோட்டல்கள் கிடைத்தன:",chatNoResults:"இந்த வடிகட்டிகளுக்கு ஏற்ற ஹோட்டல்கள் {city} நகரில் இல்லை. பட்ஜெட் அல்லது விருப்பங்களை மாற்றுங்கள்.",ratingOutOf:"5-க்கு {rating} மதிப்பீடு",perNightShort:"ஒரு இரவுக்கு",matchPercent:"{value}% பொருத்தம்",cancellationPolicyText:"வருகைக்கு 7 நாட்களுக்கு முன் ரத்து செய்தால் மாதிரி கட்டணம் இல்லை. பின்னர் ரத்து செய்தால் மதிப்பீட்டுத் தொகையில் 20% கட்டணம். உண்மையான கட்டணம் அல்லது பணத்திருப்பம் இல்லை."},
        ml: { chatResultPrefix:"{city}യിൽ {count} ഡെമോ ഹോട്ടലുകൾ കണ്ടെത്തി:",chatNoResults:"ഈ ഫിൽട്ടറുകൾക്ക് അനുയോജ്യമായ ഹോട്ടലുകൾ {city}യിൽ കണ്ടെത്തിയില്ല. ബജറ്റോ മുൻഗണനകളോ മാറ്റുക.",ratingOutOf:"5ൽ {rating} റേറ്റിംഗ്",perNightShort:"ഒരു രാത്രിക്ക്",matchPercent:"{value}% പൊരുത്തം",cancellationPolicyText:"ചെക്ക്-ഇന്നിന് കുറഞ്ഞത് 7 ദിവസം മുമ്പ് റദ്ദാക്കിയാൽ ഡെമോ ചാർജില്ല. പിന്നീട് റദ്ദാക്കിയാൽ കണക്കാക്കിയ തുകയുടെ 20%. യഥാർത്ഥ പേയ്‌മെന്റോ റീഫണ്ടോ ഇല്ല."},
        mr: { chatResultPrefix:"{city} मध्ये {count} डेमो हॉटेल्स सापडली:",chatNoResults:"या फिल्टरशी जुळणारी हॉटेल्स {city} मध्ये सापडली नाहीत. बजेट किंवा पसंती बदला.",ratingOutOf:"5 पैकी {rating} रेटिंग",perNightShort:"प्रति रात्र",matchPercent:"{value}% जुळणी",cancellationPolicyText:"चेक-इनच्या किमान 7 दिवस आधी रद्द केल्यास डेमो शुल्क नाही. त्यानंतर अंदाजित रकमेच्या 20% शुल्क. खरे पेमेंट किंवा परतावा नाही."},
        bn: { chatResultPrefix:"{city}-এ {count}টি ডেমো হোটেল পাওয়া গেছে:",chatNoResults:"এই ফিল্টারে মেলে এমন হোটেল {city}-এ নেই। বাজেট বা পছন্দ বদলে দেখুন।",ratingOutOf:"৫-এর মধ্যে {rating} রেটিং",perNightShort:"প্রতি রাত",matchPercent:"{value}% মিল",cancellationPolicyText:"চেক-ইনের অন্তত ৭ দিন আগে বাতিল করলে ডেমো চার্জ নেই। পরে বাতিল করলে আনুমানিক মোটের ২০% চার্জ। কোনো আসল পেমেন্ট বা ফেরত নেই।"},
        gu: { chatResultPrefix:"{city}માં {count} ડેમો હોટેલ મળી:",chatNoResults:"આ ફિલ્ટર સાથે મેળ ખાતી હોટેલ {city}માં મળી નથી. બજેટ અથવા પસંદગી બદલો.",ratingOutOf:"5માંથી {rating} રેટિંગ",perNightShort:"દર રાત્રિ",matchPercent:"{value}% મેળ",cancellationPolicyText:"ચેક-ઇનના ઓછામાં ઓછા 7 દિવસ પહેલાં રદ કરવાથી ડેમો ચાર્જ નથી. પછી રદ કરવાથી અંદાજિત કુલના 20% ચાર્જ. કોઈ વાસ્તવિક ચુકવણી કે રિફંડ નથી."},
        pa: { chatResultPrefix:"{city} ਵਿੱਚ {count} ਡੈਮੋ ਹੋਟਲ ਮਿਲੇ:",chatNoResults:"ਇਨ੍ਹਾਂ ਫਿਲਟਰਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦੇ ਹੋਟਲ {city} ਵਿੱਚ ਨਹੀਂ ਮਿਲੇ। ਬਜਟ ਜਾਂ ਪਸੰਦ ਬਦਲੋ।",ratingOutOf:"5 ਵਿੱਚੋਂ {rating} ਰੇਟਿੰਗ",perNightShort:"ਹਰ ਰਾਤ",matchPercent:"{value}% ਮੇਲ",cancellationPolicyText:"ਚੈੱਕ-ਇਨ ਤੋਂ ਘੱਟੋ-ਘੱਟ 7 ਦਿਨ ਪਹਿਲਾਂ ਰੱਦ ਕਰਨ 'ਤੇ ਡੈਮੋ ਫੀਸ ਨਹੀਂ। ਬਾਅਦ ਵਿੱਚ ਅੰਦਾਜ਼ੇ ਦੇ ਕੁੱਲ ਦਾ 20%। ਕੋਈ ਅਸਲ ਭੁਗਤਾਨ ਜਾਂ ਰਿਫੰਡ ਨਹੀਂ।"}
    };
    for (const [language, entries] of Object.entries(additionalChatText)) {
        Object.assign(translations[language], entries);
    }
    const additionalUiText = {
        te: {heroEyebrow:"విశ్రాంతికి మెరుగైన మార్గం",heroNote:"అంతులేని వెతుకులాట లేకుండా మీకోసం ఎంపికలు.",tripEyebrow:"మీ ప్రయాణం, మీ ఇష్టం",tripTitle:"తర్వాత ఎక్కడికి?",tripAside:"మీకు సరిపోయే చోటును కనుగొనడానికి కొన్ని వివరాలు చెప్పండి.",wifi:"వై-ఫై",womenFriendly:"మహిళలకు అనుకూల డెమో ఎంపిక",defaultResultsEyebrow:"మాకు నచ్చిన కొన్ని ప్రదేశాలు",defaultResultsTitle:"మీ ప్రయాణానికి సరిపోయే బస",sortBy:"క్రమబద్ధీకరణ",transparency:"పారదర్శకతకు ప్రాధాన్యం",safetySummary:"పోల్చడానికి హోటల్ కార్డులో భద్రత పోలికను ఎంచుకోండి.",urgentHelp:"అత్యవసర సహాయం కావాలా?",emergency:"అత్యవసర సేవ",womenHelpline:"మహిళల హెల్ప్‌లైన్",noMatch:"సరిపోలికలు లేవు.",noSaved:"ఇంకా సేవ్ చేసిన బసలు లేవు.",reviewCancellation:"రద్దును సమీక్షించండి",confirmCancellation:"డెమో రద్దును నిర్ధారించండి"},
        ta: {heroEyebrow:"பயணத்திற்கான சிறந்த வழி",heroNote:"முடிவில்லாத தேடலின்றி உங்களுக்கான தேர்வுகள்.",tripEyebrow:"உங்கள் பயணம், உங்கள் விருப்பம்",tripTitle:"அடுத்து எங்கே?",tripAside:"உங்களுக்கான இடத்தைக் கண்டறிய சில விவரங்கள் உதவும்.",wifi:"வைஃபை",womenFriendly:"பெண்களுக்கு உகந்த மாதிரி விருப்பம்",defaultResultsEyebrow:"எங்களுக்குப் பிடித்த சில இடங்கள்",defaultResultsTitle:"உங்கள் பயணத்திற்கான தங்குமிடம்",sortBy:"வரிசைப்படுத்து",transparency:"வெளிப்படைத்தன்மை முதலில்",safetySummary:"ஒப்பிட ஹோட்டல் அட்டையில் பாதுகாப்பை ஒப்பிடு என்பதைத் தேர்ந்தெடுக்கவும்.",urgentHelp:"அவசர உதவி வேண்டுமா?",emergency:"அவசர உதவி",womenHelpline:"மகளிர் உதவி எண்",noMatch:"பொருத்தம் இல்லை.",noSaved:"இன்னும் சேமித்த தங்குமிடங்கள் இல்லை.",reviewCancellation:"ரத்துசெய்தலைப் பரிசீலிக்கவும்",confirmCancellation:"மாதிரி ரத்துசெய்தலை உறுதிசெய்"},
        ml: {heroEyebrow:"യാത്രയ്ക്ക് മികച്ചൊരു വഴി",heroNote:"അവസാനമില്ലാത്ത തിരച്ചിലില്ലാതെ നിങ്ങൾക്കായി തിരഞ്ഞെടുത്തത്.",tripEyebrow:"നിങ്ങളുടെ യാത്ര, നിങ്ങളുടെ രീതി",tripTitle:"അടുത്തത് എവിടേക്ക്?",tripAside:"നിങ്ങൾക്ക് അനുയോജ്യമായ താമസം കണ്ടെത്താൻ ചില വിവരങ്ങൾ സഹായിക്കും.",wifi:"വൈ-ഫൈ",womenFriendly:"സ്ത്രീസൗഹൃദ ഡെമോ മുൻഗണന",defaultResultsEyebrow:"ഞങ്ങൾ ഇഷ്ടപ്പെടുന്ന ചില ഇടങ്ങൾ",defaultResultsTitle:"നിങ്ങളുടെ യാത്രയ്ക്ക് അനുയോജ്യമായ താമസം",sortBy:"ക്രമീകരിക്കുക",transparency:"സുതാര്യത ആദ്യം",safetySummary:"താരതമ്യം ചെയ്യാൻ ഹോട്ടൽ കാർഡിലെ സുരക്ഷ താരതമ്യം തിരഞ്ഞെടുക്കുക.",urgentHelp:"അടിയന്തര സഹായം വേണോ?",emergency:"അടിയന്തര പ്രതികരണം",womenHelpline:"വനിതാ ഹെൽപ്പ്‌ലൈൻ",noMatch:"പൊരുത്തമുള്ളത് കണ്ടെത്തിയില്ല.",noSaved:"സേവ് ചെയ്ത താമസങ്ങൾ ഒന്നുമില്ല.",reviewCancellation:"റദ്ദാക്കൽ പരിശോധിക്കുക",confirmCancellation:"ഡെമോ റദ്ദാക്കൽ സ്ഥിരീകരിക്കുക"},
        mr: {heroEyebrow:"प्रवासाचा अधिक चांगला मार्ग",heroNote:"अंतहीन शोधाशिवाय तुमच्यासाठी निवड.",tripEyebrow:"तुमची सहल, तुमच्या पद्धतीने",tripTitle:"आता कुठे?",tripAside:"तुमच्यासाठी योग्य जागा शोधण्यासाठी काही तपशील सांगा.",wifi:"वाय-फाय",womenFriendly:"महिलांसाठी अनुकूल डेमो पर्याय",defaultResultsEyebrow:"आम्हाला आवडलेली काही ठिकाणे",defaultResultsTitle:"तुमच्या सहलीसाठी योग्य निवास",sortBy:"क्रमवारी",transparency:"पारदर्शकता प्रथम",safetySummary:"तुलनेसाठी हॉटेल कार्डवरील सुरक्षा तुलना निवडा.",urgentHelp:"तातडीची मदत हवी आहे?",emergency:"आपत्कालीन मदत",womenHelpline:"महिला हेल्पलाइन",noMatch:"जुळणारे पर्याय नाहीत.",noSaved:"अद्याप जतन केलेली ठिकाणे नाहीत.",reviewCancellation:"रद्द करण्याचा आढावा",confirmCancellation:"डेमो रद्द करणे निश्चित करा"},
        bn: {heroEyebrow:"ভ্রমণের আরও ভালো উপায়",heroNote:"অন্তহীন খোঁজ ছাড়াই আপনার জন্য বাছাই।",tripEyebrow:"আপনার ভ্রমণ, আপনার মতো",tripTitle:"এরপর কোথায়?",tripAside:"আপনার উপযুক্ত জায়গা খুঁজতে কয়েকটি তথ্য দিন।",wifi:"ওয়াই-ফাই",womenFriendly:"নারীবান্ধব ডেমো পছন্দ",defaultResultsEyebrow:"আমাদের পছন্দের কয়েকটি জায়গা",defaultResultsTitle:"আপনার ভ্রমণের উপযুক্ত থাকার জায়গা",sortBy:"সাজান",transparency:"স্বচ্ছতা আগে",safetySummary:"তুলনা করতে হোটেল কার্ডে নিরাপত্তা তুলনা বেছে নিন।",urgentHelp:"জরুরি সাহায্য দরকার?",emergency:"জরুরি সহায়তা",womenHelpline:"মহিলা হেল্পলাইন",noMatch:"মিল পাওয়া যায়নি।",noSaved:"এখনও কিছু সংরক্ষিত নেই।",reviewCancellation:"বাতিলের তথ্য দেখুন",confirmCancellation:"ডেমো বাতিল নিশ্চিত করুন"},
        gu: {heroEyebrow:"પ્રવાસ માટે વધુ સારી રીત",heroNote:"અંતહીન શોધ વિના તમારા માટે પસંદગીઓ.",tripEyebrow:"તમારી સફર, તમારી રીતે",tripTitle:"આગળ ક્યાં?",tripAside:"તમારી યોગ્ય જગ્યા શોધવા માટે થોડી વિગતો આપો.",wifi:"વાઇ-ફાઇ",womenFriendly:"મહિલા-મૈત્રીપૂર્ણ ડેમો પસંદગી",defaultResultsEyebrow:"અમને ગમતી કેટલીક જગ્યાઓ",defaultResultsTitle:"તમારી સફર માટે યોગ્ય રોકાણ",sortBy:"ક્રમમાં ગોઠવો",transparency:"પારદર્શિતા પ્રથમ",safetySummary:"સરખામણી માટે હોટેલ કાર્ડમાં સલામતી સરખામણી પસંદ કરો.",urgentHelp:"તાત્કાલિક મદદ જોઈએ?",emergency:"કટોકટી સહાય",womenHelpline:"મહિલા હેલ્પલાઇન",noMatch:"મેળ ખાતું મળ્યું નથી.",noSaved:"હજુ સાચવેલી જગ્યા નથી.",reviewCancellation:"રદ કરવાની સમીક્ષા",confirmCancellation:"ડેમો રદ કરવાની પુષ્ટિ કરો"},
        pa: {heroEyebrow:"ਸਫ਼ਰ ਦਾ ਵਧੀਆ ਤਰੀਕਾ",heroNote:"ਬੇਅੰਤ ਖੋਜ ਤੋਂ ਬਿਨਾਂ ਤੁਹਾਡੇ ਲਈ ਚੋਣਾਂ।",tripEyebrow:"ਤੁਹਾਡਾ ਸਫ਼ਰ, ਤੁਹਾਡੇ ਢੰਗ ਨਾਲ",tripTitle:"ਅੱਗੇ ਕਿੱਥੇ?",tripAside:"ਤੁਹਾਡੇ ਲਈ ਢੁੱਕਵੀਂ ਥਾਂ ਲੱਭਣ ਲਈ ਕੁਝ ਵੇਰਵੇ ਦਿਓ।",wifi:"ਵਾਈ-ਫਾਈ",womenFriendly:"ਔਰਤਾਂ ਲਈ ਢੁੱਕਵੀਂ ਡੈਮੋ ਪਸੰਦ",defaultResultsEyebrow:"ਕੁਝ ਥਾਵਾਂ ਜੋ ਸਾਨੂੰ ਪਸੰਦ ਹਨ",defaultResultsTitle:"ਤੁਹਾਡੇ ਸਫ਼ਰ ਲਈ ਢੁੱਕਵੀਂ ਥਾਂ",sortBy:"ਕ੍ਰਮਬੱਧ ਕਰੋ",transparency:"ਪਾਰਦਰਸ਼ਤਾ ਪਹਿਲਾਂ",safetySummary:"ਤੁਲਨਾ ਲਈ ਹੋਟਲ ਕਾਰਡ ਉੱਤੇ ਸੁਰੱਖਿਆ ਦੀ ਤੁਲਨਾ ਚੁਣੋ।",urgentHelp:"ਤੁਰੰਤ ਮਦਦ ਚਾਹੀਦੀ ਹੈ?",emergency:"ਐਮਰਜੈਂਸੀ ਮਦਦ",womenHelpline:"ਔਰਤਾਂ ਦੀ ਹੈਲਪਲਾਈਨ",noMatch:"ਕੋਈ ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ।",noSaved:"ਹਾਲੇ ਕੋਈ ਥਾਂ ਸੰਭਾਲੀ ਨਹੀਂ।",reviewCancellation:"ਰੱਦ ਕਰਨ ਦੀ ਸਮੀਖਿਆ",confirmCancellation:"ਡੈਮੋ ਰੱਦ ਕਰਨ ਦੀ ਪੁਸ਼ਟੀ"}
    };
    for (const [language, entries] of Object.entries(additionalUiText)) {
        Object.assign(translations[language], entries);
    }
    const bookingText = {
        te: {viewBookings:"నా బుకింగ్‌లను చూడండి",bookingConfirmed:"డెమో బుకింగ్ నిర్ధారించబడింది",bookingRecorded:"డెమో బుకింగ్ నమోదు చేయబడింది.",bookingId:"బుకింగ్ ID",noRealBooking:"నిజమైన హోటల్ బుకింగ్ లేదా చెల్లింపు జరగలేదు.",estimatedTotal:"అంచనా మొత్తం",guestLabel:"అతిథి",phoneLabel:"ఫోన్",datesLabel:"తేదీలు",statusLabel:"స్థితి",cancellationCharge:"డెమో రద్దు ఛార్జీ",viewBookingDetails:"బుకింగ్ వివరాలను చూడండి",hideBookingDetails:"బుకింగ్ వివరాలను దాచండి",reviewCancellation:"రద్దును సమీక్షించండి",keepBooking:"బుకింగ్‌ను ఉంచండి",noRefund:"నిజమైన రీఫండ్ చేయలేదు."},
        ta: {viewBookings:"என் முன்பதிவுகளைப் பார்",bookingConfirmed:"மாதிரி முன்பதிவு உறுதிசெய்யப்பட்டது",bookingRecorded:"மாதிரி முன்பதிவு பதிவு செய்யப்பட்டது.",bookingId:"முன்பதிவு எண்",noRealBooking:"உண்மையான ஹோட்டல் முன்பதிவு அல்லது கட்டணம் செய்யப்படவில்லை.",estimatedTotal:"மதிப்பிடப்பட்ட மொத்தம்",guestLabel:"விருந்தினர்",phoneLabel:"தொலைபேசி",datesLabel:"தேதிகள்",statusLabel:"நிலை",cancellationCharge:"மாதிரி ரத்துக் கட்டணம்",viewBookingDetails:"முன்பதிவு விவரங்களைப் பார்",hideBookingDetails:"விவரங்களை மறை",reviewCancellation:"ரத்துசெய்தலைப் பரிசீலிக்கவும்",keepBooking:"முன்பதிவை வைத்திரு",noRefund:"உண்மையான பணத்திருப்பம் செய்யப்படவில்லை."},
        ml: {viewBookings:"എന്റെ ബുക്കിങ്ങുകൾ കാണുക",bookingConfirmed:"ഡെമോ ബുക്കിംഗ് സ്ഥിരീകരിച്ചു",bookingRecorded:"ഡെമോ ബുക്കിംഗ് രേഖപ്പെടുത്തി.",bookingId:"ബുക്കിംഗ് ഐഡി",noRealBooking:"യഥാർത്ഥ ഹോട്ടൽ ബുക്കിംഗോ പേയ്‌മെന്റോ നടന്നിട്ടില്ല.",estimatedTotal:"കണക്കാക്കിയ ആകെ തുക",guestLabel:"അതിഥി",phoneLabel:"ഫോൺ",datesLabel:"തീയതികൾ",statusLabel:"നില",cancellationCharge:"ഡെമോ റദ്ദാക്കൽ ചാർജ്",viewBookingDetails:"ബുക്കിംഗ് വിശദാംശങ്ങൾ കാണുക",hideBookingDetails:"വിശദാംശങ്ങൾ മറയ്ക്കുക",reviewCancellation:"റദ്ദാക്കൽ പരിശോധിക്കുക",keepBooking:"ബുക്കിംഗ് നിലനിർത്തുക",noRefund:"യഥാർത്ഥ റീഫണ്ട് നൽകിയിട്ടില്ല."},
        mr: {viewBookings:"माझी बुकिंग पहा",bookingConfirmed:"डेमो बुकिंग निश्चित झाली",bookingRecorded:"डेमो बुकिंग नोंदवली.",bookingId:"बुकिंग आयडी",noRealBooking:"खरे हॉटेल आरक्षण किंवा पेमेंट झालेले नाही.",estimatedTotal:"अंदाजित एकूण",guestLabel:"पाहुणे",phoneLabel:"फोन",datesLabel:"तारखा",statusLabel:"स्थिती",cancellationCharge:"डेमो रद्द शुल्क",viewBookingDetails:"बुकिंग तपशील पहा",hideBookingDetails:"तपशील लपवा",reviewCancellation:"रद्द करण्याचा आढावा",keepBooking:"बुकिंग ठेवा",noRefund:"खरा परतावा दिलेला नाही."},
        bn: {viewBookings:"আমার বুকিং দেখুন",bookingConfirmed:"ডেমো বুকিং নিশ্চিত হয়েছে",bookingRecorded:"ডেমো বুকিং নথিভুক্ত হয়েছে।",bookingId:"বুকিং আইডি",noRealBooking:"কোনো আসল হোটেল বুকিং বা পেমেন্ট হয়নি।",estimatedTotal:"আনুমানিক মোট",guestLabel:"অতিথি",phoneLabel:"ফোন",datesLabel:"তারিখ",statusLabel:"অবস্থা",cancellationCharge:"ডেমো বাতিল চার্জ",viewBookingDetails:"বুকিংয়ের বিবরণ দেখুন",hideBookingDetails:"বিবরণ লুকান",reviewCancellation:"বাতিলের তথ্য দেখুন",keepBooking:"বুকিং রাখুন",noRefund:"কোনো আসল টাকা ফেরত দেওয়া হয়নি।"},
        gu: {viewBookings:"મારી બુકિંગ જુઓ",bookingConfirmed:"ડેમો બુકિંગની પુષ્ટિ થઈ",bookingRecorded:"ડેમો બુકિંગ નોંધાઈ.",bookingId:"બુકિંગ ID",noRealBooking:"કોઈ વાસ્તવિક હોટેલ બુકિંગ કે ચુકવણી થઈ નથી.",estimatedTotal:"અંદાજિત કુલ",guestLabel:"મહેમાન",phoneLabel:"ફોન",datesLabel:"તારીખો",statusLabel:"સ્થિતિ",cancellationCharge:"ડેમો રદ ચાર્જ",viewBookingDetails:"બુકિંગની વિગતો જુઓ",hideBookingDetails:"વિગતો છુપાવો",reviewCancellation:"રદ કરવાની સમીક્ષા",keepBooking:"બુકિંગ રાખો",noRefund:"કોઈ વાસ્તવિક રિફંડ આપવામાં આવ્યું નથી."},
        pa: {viewBookings:"ਮੇਰੀਆਂ ਬੁਕਿੰਗਾਂ ਵੇਖੋ",bookingConfirmed:"ਡੈਮੋ ਬੁਕਿੰਗ ਦੀ ਪੁਸ਼ਟੀ ਹੋ ਗਈ",bookingRecorded:"ਡੈਮੋ ਬੁਕਿੰਗ ਦਰਜ ਹੋਈ।",bookingId:"ਬੁਕਿੰਗ ID",noRealBooking:"ਕੋਈ ਅਸਲ ਹੋਟਲ ਬੁਕਿੰਗ ਜਾਂ ਭੁਗਤਾਨ ਨਹੀਂ ਹੋਇਆ।",estimatedTotal:"ਅੰਦਾਜ਼ਨ ਕੁੱਲ",guestLabel:"ਮਹਿਮਾਨ",phoneLabel:"ਫ਼ੋਨ",datesLabel:"ਤਾਰੀਖਾਂ",statusLabel:"ਸਥਿਤੀ",cancellationCharge:"ਡੈਮੋ ਰੱਦ ਫੀਸ",viewBookingDetails:"ਬੁਕਿੰਗ ਦੇ ਵੇਰਵੇ ਵੇਖੋ",hideBookingDetails:"ਵੇਰਵੇ ਲੁਕਾਓ",reviewCancellation:"ਰੱਦ ਕਰਨ ਦੀ ਸਮੀਖਿਆ",keepBooking:"ਬੁਕਿੰਗ ਰੱਖੋ",noRefund:"ਕੋਈ ਅਸਲ ਰਿਫੰਡ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।"}
    };
    for (const [language, entries] of Object.entries(bookingText)) {
        Object.assign(translations[language], entries);
    }
    const bookingExtras = {
        kn: {night:"ರಾತ್ರಿ",nights:"ರಾತ್ರಿಗಳು",perRoomNight:"ಪ್ರತಿ ಕೊಠಡಿಗೆ, ಪ್ರತಿ ರಾತ್ರಿ",bookingProjectNotice:"ಯೋಜನೆಯ ಪ್ರದರ್ಶನ ಮಾತ್ರ. ನಿಜವಾದ ಹೋಟೆಲ್ ಬುಕಿಂಗ್ ಅಥವಾ ಪಾವತಿ ಆಗುವುದಿಲ್ಲ.",noRealReservation:"ಯೋಜನೆಯ ಪ್ರದರ್ಶನ ಮಾತ್ರ; ನಿಜವಾದ ಬುಕಿಂಗ್ ಅಥವಾ ಪಾವತಿ ಇಲ್ಲ.",cancelled:"ರದ್ದಾಗಿದೆ",confirmedDemo:"ಮಾದರಿ ದೃಢವಾಗಿದೆ",guestsRooms:"ಅತಿಥಿಗಳು / ಕೊಠಡಿಗಳು",totalLabel:"ಅಂದಾಜು ಒಟ್ಟು",cancellationNote:"ಪ್ರದರ್ಶನ ಮಾತ್ರ: ಇದು ನಿಜವಾದ ಬುಕಿಂಗ್, ಶುಲ್ಕ ಅಥವಾ ಮರುಪಾವತಿ ಅಲ್ಲ."},
        hi: {night:"रात",nights:"रातें",perRoomNight:"प्रति कमरा प्रति रात",bookingProjectNotice:"केवल परियोजना प्रदर्शन। इससे वास्तविक होटल आरक्षण या भुगतान नहीं होगा.",noRealReservation:"केवल परियोजना प्रदर्शन; वास्तविक आरक्षण या भुगतान नहीं।",cancelled:"रद्द",confirmedDemo:"डेमो पुष्ट",guestsRooms:"अतिथि / कमरे",totalLabel:"अनुमानित कुल",cancellationNote:"केवल प्रदर्शन: यह वास्तविक आरक्षण, शुल्क या धनवापसी नहीं है।"},
        te: {night:"రాత్రి",nights:"రాత్రులు",perRoomNight:"ప్రతి గదికి, ప్రతి రాత్రికి",bookingProjectNotice:"ప్రాజెక్ట్ ప్రదర్శన మాత్రమే. నిజమైన హోటల్ బుకింగ్ లేదా చెల్లింపు జరగదు.",noRealReservation:"ప్రాజెక్ట్ డెమో మాత్రమే; నిజమైన రిజర్వేషన్ లేదా చెల్లింపు లేదు.",guest:"అతిథి",room:"గది",guestsRooms:"అతిథులు / గదులు",totalLabel:"అంచనా మొత్తం",cancellationNote:"ప్రదర్శన మాత్రమే: ఇది నిజమైన బుకింగ్, ఛార్జీ లేదా రీఫండ్ కాదు."},
        ta: {night:"இரவு",nights:"இரவுகள்",perRoomNight:"ஒரு அறைக்கு, ஒரு இரவுக்கு",bookingProjectNotice:"திட்டக் காட்சி மட்டுமே. உண்மையான ஹோட்டல் முன்பதிவு அல்லது கட்டணம் இல்லை.",noRealReservation:"திட்டக் காட்சி மட்டுமே; உண்மையான முன்பதிவு அல்லது கட்டணம் இல்லை.",guest:"விருந்தினர்",room:"அறை",guestsRooms:"விருந்தினர்கள் / அறைகள்",totalLabel:"மதிப்பிடப்பட்ட மொத்தம்",cancellationNote:"காட்சி மட்டுமே: இது உண்மையான முன்பதிவு, கட்டணம் அல்லது பணத்திருப்பம் அல்ல."},
        ml: {night:"രാത്രി",nights:"രാത്രികൾ",perRoomNight:"ഒരു മുറിക്ക്, ഒരു രാത്രിക്ക്",bookingProjectNotice:"പ്രോജക്റ്റ് ഡെമോ മാത്രം. യഥാർത്ഥ ഹോട്ടൽ ബുക്കിംഗോ പേയ്‌മെന്റോ ഇല്ല.",noRealReservation:"പ്രോജക്റ്റ് ഡെമോ മാത്രം; യഥാർത്ഥ റിസർവേഷനോ പേയ്‌മെന്റോ ഇല്ല.",guest:"അതിഥി",room:"മുറി",guestsRooms:"അതിഥികൾ / മുറികൾ",totalLabel:"കണക്കാക്കിയ ആകെ തുക",cancellationNote:"ഡെമോ മാത്രം: യഥാർത്ഥ ബുക്കിംഗോ ചാർജോ റീഫണ്ടോ അല്ല."},
        mr: {night:"रात्र",nights:"रात्री",perRoomNight:"प्रति खोली प्रति रात्र",bookingProjectNotice:"फक्त प्रकल्पाचे प्रात्यक्षिक. खरे हॉटेल आरक्षण किंवा पेमेंट होत नाही.",noRealReservation:"फक्त प्रकल्पाचे प्रात्यक्षिक; खरे आरक्षण किंवा पेमेंट नाही.",guest:"पाहुणा",room:"खोली",guestsRooms:"पाहुणे / खोल्या",totalLabel:"अंदाजित एकूण",cancellationNote:"फक्त प्रात्यक्षिक: हे खरे आरक्षण, शुल्क किंवा परतावा नाही."},
        bn: {night:"রাত",nights:"রাত",perRoomNight:"প্রতি ঘর প্রতি রাত",bookingProjectNotice:"শুধু প্রকল্পের প্রদর্শনী। আসল হোটেল বুকিং বা পেমেন্ট হবে না।",noRealReservation:"শুধু প্রকল্পের প্রদর্শনী; আসল বুকিং বা পেমেন্ট নয়।",guest:"অতিথি",room:"ঘর",guestsRooms:"অতিথি / ঘর",totalLabel:"আনুমানিক মোট",cancellationNote:"শুধু প্রদর্শনী: এটি আসল বুকিং, চার্জ বা ফেরত নয়।"},
        gu: {night:"રાત્રિ",nights:"રાત્રિઓ",perRoomNight:"દર રૂમ, દર રાત્રિ",bookingProjectNotice:"માત્ર પ્રોજેક્ટનું પ્રદર્શન. વાસ્તવિક હોટેલ બુકિંગ કે ચુકવણી થતી નથી.",noRealReservation:"માત્ર પ્રોજેક્ટ ડેમો; વાસ્તવિક બુકિંગ કે ચુકવણી નથી.",guest:"મહેમાન",room:"રૂમ",guestsRooms:"મહેમાનો / રૂમ",totalLabel:"અંદાજિત કુલ",cancellationNote:"માત્ર પ્રદર્શન: આ વાસ્તવિક બુકિંગ, ચાર્જ કે રિફંડ નથી."},
        pa: {night:"ਰਾਤ",nights:"ਰਾਤਾਂ",perRoomNight:"ਹਰ ਕਮਰੇ ਲਈ, ਹਰ ਰਾਤ",bookingProjectNotice:"ਸਿਰਫ਼ ਪ੍ਰੋਜੈਕਟ ਡੈਮੋ। ਕੋਈ ਅਸਲ ਹੋਟਲ ਬੁਕਿੰਗ ਜਾਂ ਭੁਗਤਾਨ ਨਹੀਂ ਹੁੰਦਾ।",noRealReservation:"ਸਿਰਫ਼ ਪ੍ਰੋਜੈਕਟ ਡੈਮੋ; ਕੋਈ ਅਸਲ ਰਿਜ਼ਰਵੇਸ਼ਨ ਜਾਂ ਭੁਗਤਾਨ ਨਹੀਂ।",guest:"ਮਹਿਮਾਨ",room:"ਕਮਰਾ",guestsRooms:"ਮਹਿਮਾਨ / ਕਮਰੇ",totalLabel:"ਅੰਦਾਜ਼ਨ ਕੁੱਲ",cancellationNote:"ਸਿਰਫ਼ ਡੈਮੋ: ਇਹ ਅਸਲ ਬੁਕਿੰਗ, ਫੀਸ ਜਾਂ ਰਿਫੰਡ ਨਹੀਂ ਹੈ।"}
    };
    for (const [language, entries] of Object.entries(bookingExtras)) {
        Object.assign(translations[language], entries);
    }
    const extraPageText = {
        te: {heroCaption:"నెమ్మదిగా విశ్రాంతి తీసుకునే చోటు",heroStamp:"మీ తదుపరి అధ్యాయం",step1Title:"మీకు ముఖ్యమైనది చెప్పండి",step1Text:"మీ నగరం, బడ్జెట్ మరియు అవసరమైన సౌకర్యాలు.",step2Title:"ఉత్తమ సరిపోలికలను చూడండి",step2Text:"మీ ప్రాధాన్యతలు మరియు అతిథి రేటింగ్‌తో బసలను ర్యాంక్ చేస్తాము.",step3Title:"మీదిగా చేసుకోండి",step3Text:"ఇష్టమైనదాన్ని సేవ్ చేయండి, వివరాలు చూడండి లేదా ముందస్తు బుకింగ్ అభ్యర్థించండి.",howTitle:"మంచి బసలు. మెరుగైన సరిపోలిక.",footerText:"మీ తదుపరి ఇష్టమైన ప్రదేశాన్ని కనుగొనడానికి.",bookingDisclaimer:"ఈ సర్వర్ సెషన్‌లో సృష్టించిన ముందస్తు బుకింగ్‌లు మాత్రమే ఇక్కడ కనిపిస్తాయి. సర్వర్ పునఃప్రారంభమైనప్పుడు డెమో డేటా తొలగుతుంది.",safetyNotice:"భద్రతా సమాచారం స్వతంత్రంగా ధృవీకరించబడలేదు; వ్యక్తిగత భద్రతకు హామీ కాదు.",noHotelsSelected:"హోటళ్లు ఎంచుకోలేదు. గరిష్ఠంగా మూడు నమూనాలను పోల్చవచ్చు.",cancelled:"రద్దు చేయబడింది",confirmedDemo:"డెమో నిర్ధారించబడింది"},
        ta: {heroCaption:"மெதுவாக ஓய்வெடுக்க ஏற்ற இடம்",heroStamp:"உங்கள் அடுத்த அத்தியாயம்",step1Title:"உங்களுக்கு முக்கியமானதைச் சொல்லுங்கள்",step1Text:"உங்கள் நகரம், பட்ஜெட் மற்றும் தேவையான வசதிகள்.",step2Title:"சிறந்த பொருத்தங்களைப் பாருங்கள்",step2Text:"உங்கள் விருப்பங்கள் மற்றும் விருந்தினர் மதிப்பீட்டின் அடிப்படையில் தரவரிசைப்படுத்துகிறோம்.",step3Title:"உங்களுக்கானதாக மாற்றுங்கள்",step3Text:"விருப்பமானதைச் சேமிக்கவும், விவரங்களைப் பார்க்கவும் அல்லது முன்பதிவு கோரவும்.",howTitle:"நல்ல தங்குமிடம். சிறந்த பொருத்தம்.",footerText:"உங்கள் அடுத்த விருப்பமான இடத்தைக் கண்டறிய.",bookingDisclaimer:"இந்த சர்வர் அமர்வில் உருவாக்கிய முன்பதிவுகள் மட்டுமே இங்கே காட்டப்படும். சர்வர் மறுதொடங்கும்போது டெமோ தரவு அழியும்.",safetyNotice:"பாதுகாப்புத் தகவல் சுயாதீனமாக சரிபார்க்கப்படவில்லை; தனிப்பட்ட பாதுகாப்புக்கு உத்தரவாதமில்லை.",noHotelsSelected:"ஹோட்டல்கள் தேர்ந்தெடுக்கப்படவில்லை. அதிகபட்சம் மூன்று மாதிரிகளை ஒப்பிடலாம்.",cancelled:"ரத்துசெய்யப்பட்டது",confirmedDemo:"டெமோ உறுதிசெய்யப்பட்டது"},
        ml: {heroCaption:"സാവധാനം വിശ്രമിക്കാൻ പറ്റിയ ഇടം",heroStamp:"നിങ്ങളുടെ അടുത്ത അധ്യായം",step1Title:"പ്രധാനമായത് പറയൂ",step1Text:"നിങ്ങളുടെ നഗരം, ബജറ്റ്, ആവശ്യമായ സൗകര്യങ്ങൾ.",step2Title:"മികച്ച പൊരുത്തങ്ങൾ കാണൂ",step2Text:"നിങ്ങളുടെ മുൻഗണനകളും അതിഥി റേറ്റിംഗും അനുസരിച്ച് താമസങ്ങൾ ക്രമീകരിക്കുന്നു.",step3Title:"നിങ്ങളുടേതാക്കൂ",step3Text:"ഇഷ്ടപ്പെട്ടത് സേവ് ചെയ്യുക, വിശദാംശങ്ങൾ കാണുക, അല്ലെങ്കിൽ പ്രീ-ബുക്കിംഗ് അഭ്യർത്ഥിക്കുക.",howTitle:"നല്ല താമസം. മികച്ച പൊരുത്തം.",footerText:"നിങ്ങളുടെ അടുത്ത പ്രിയപ്പെട്ട ഇടം കണ്ടെത്താൻ.",bookingDisclaimer:"ഈ സെർവർ സെഷനിൽ സൃഷ്ടിച്ച പ്രീ-ബുക്കിങ്ങുകൾ മാത്രമേ ഇവിടെ കാണൂ. സെർവർ പുനരാരംഭിക്കുമ്പോൾ ഡെമോ ഡാറ്റ മായും.",safetyNotice:"സുരക്ഷാ വിവരം സ്വതന്ത്രമായി പരിശോധിച്ചിട്ടില്ല; വ്യക്തിഗത സുരക്ഷ ഉറപ്പാക്കുന്നില്ല.",noHotelsSelected:"ഹോട്ടലുകളൊന്നും തിരഞ്ഞെടുത്തിട്ടില്ല. മൂന്ന് മാതൃകകൾ വരെ താരതമ്യം ചെയ്യാം.",cancelled:"റദ്ദാക്കി",confirmedDemo:"ഡെമോ സ്ഥിരീകരിച്ചു"},
        mr: {heroCaption:"निवांत थांबण्यासारखे ठिकाण",heroStamp:"तुमचा पुढचा अध्याय",step1Title:"काय महत्त्वाचे ते सांगा",step1Text:"तुमचे शहर, बजेट आणि आवश्यक सुखसोयी.",step2Title:"तुमचे सर्वोत्तम पर्याय पहा",step2Text:"तुमची पसंती आणि पाहुण्यांच्या रेटिंगनुसार निवास क्रमवारीत लावतो.",step3Title:"तुमचे बनवा",step3Text:"आवडते जतन करा, तपशील पहा किंवा आगाऊ बुकिंग विनंती पाठवा.",howTitle:"छान निवास. उत्तम जुळणी.",footerText:"तुमचे पुढचे आवडते ठिकाण शोधण्यासाठी.",bookingDisclaimer:"या सर्व्हर सत्रात तयार केलेली आगाऊ बुकिंग येथे दिसतात. सर्व्हर रीस्टार्ट झाल्यावर डेमो डेटा पुसला जातो.",safetyNotice:"सुरक्षा माहिती स्वतंत्रपणे सत्यापित केलेली नाही आणि वैयक्तिक सुरक्षिततेची हमी देत नाही.",noHotelsSelected:"हॉटेल निवडलेले नाही. तीन नमुन्यांची तुलना करता येईल.",cancelled:"रद्द",confirmedDemo:"डेमो निश्चित"},
        bn: {heroCaption:"ধীরে বিশ্রাম নেওয়ার মতো জায়গা",heroStamp:"আপনার পরের অধ্যায়",step1Title:"কী গুরুত্বপূর্ণ তা জানান",step1Text:"আপনার শহর, বাজেট ও প্রয়োজনীয় আরাম।",step2Title:"সেরা মিলগুলি দেখুন",step2Text:"আপনার পছন্দ ও অতিথির রেটিং অনুযায়ী থাকার জায়গা সাজাই।",step3Title:"নিজের মতো করে নিন",step3Text:"পছন্দেরটি সংরক্ষণ, বিবরণ দেখা বা আগাম বুকিংয়ের অনুরোধ করুন।",howTitle:"ভালো থাকা। আরও ভালো মিল।",footerText:"আপনার পরের পছন্দের জায়গা খুঁজতে।",bookingDisclaimer:"এই সার্ভার সেশনে তৈরি আগাম বুকিং এখানে দেখা যায়। সার্ভার পুনরায় চালু হলে ডেমো তথ্য মুছে যায়।",safetyNotice:"নিরাপত্তার তথ্য স্বাধীনভাবে যাচাই করা হয়নি এবং ব্যক্তিগত নিরাপত্তার নিশ্চয়তা দেয় না।",noHotelsSelected:"কোনো হোটেল বাছা হয়নি। সর্বোচ্চ তিনটি নমুনা তুলনা করতে পারেন।",cancelled:"বাতিল",confirmedDemo:"ডেমো নিশ্চিত"},
        gu: {heroCaption:"ધીમે આરામ કરવા જેવી જગ્યા",heroStamp:"તમારો આગળનો અધ્યાય",step1Title:"તમારા માટે શું મહત્વનું તે કહો",step1Text:"તમારું શહેર, બજેટ અને જરૂરી સુવિધાઓ.",step2Title:"તમારા શ્રેષ્ઠ મેળ જુઓ",step2Text:"તમારી પસંદગી અને મહેમાન રેટિંગથી રોકાણને ક્રમ આપીએ છીએ.",step3Title:"તમારું બનાવો",step3Text:"મનપસંદ સાચવો, વિગતો જુઓ અથવા પ્રી-બુકિંગ વિનંતી મોકલો.",howTitle:"સારી જગ્યા. વધુ સારો મેળ.",footerText:"તમારી આગલી મનપસંદ જગ્યા શોધવા માટે.",bookingDisclaimer:"આ સર્વર સત્રમાં બનાવેલી પ્રી-બુકિંગ અહીં દેખાશે. સર્વર ફરી શરૂ થાય ત્યારે ડેમો ડેટા સાફ થાય છે.",safetyNotice:"સલામતીની માહિતી સ્વતંત્ર રીતે ચકાસેલી નથી અને વ્યક્તિગત સલામતીની ખાતરી આપતી નથી.",noHotelsSelected:"કોઈ હોટેલ પસંદ નથી. વધુમાં વધુ ત્રણ નમૂનાની સરખામણી કરી શકો.",cancelled:"રદ",confirmedDemo:"ડેમો પુષ્ટિ"},
        pa: {heroCaption:"ਆਰਾਮ ਨਾਲ ਠਹਿਰਨ ਵਾਲੀ ਥਾਂ",heroStamp:"ਤੁਹਾਡਾ ਅਗਲਾ ਅਧਿਆਇ",step1Title:"ਦੱਸੋ ਤੁਹਾਡੇ ਲਈ ਕੀ ਜ਼ਰੂਰੀ ਹੈ",step1Text:"ਤੁਹਾਡਾ ਸ਼ਹਿਰ, ਬਜਟ ਅਤੇ ਲੋੜੀਂਦੀਆਂ ਸਹੂਲਤਾਂ।",step2Title:"ਆਪਣੇ ਵਧੀਆ ਮੇਲ ਵੇਖੋ",step2Text:"ਤੁਹਾਡੀ ਪਸੰਦ ਅਤੇ ਮਹਿਮਾਨ ਰੇਟਿੰਗ ਮੁਤਾਬਕ ਥਾਵਾਂ ਕ੍ਰਮਬੱਧ ਕਰਦੇ ਹਾਂ।",step3Title:"ਇਸਨੂੰ ਆਪਣਾ ਬਣਾਓ",step3Text:"ਮਨਪਸੰਦ ਸੰਭਾਲੋ, ਵੇਰਵੇ ਵੇਖੋ ਜਾਂ ਪ੍ਰੀ-ਬੁਕਿੰਗ ਦੀ ਬੇਨਤੀ ਕਰੋ।",howTitle:"ਚੰਗੀ ਥਾਂ। ਵਧੀਆ ਮੇਲ।",footerText:"ਤੁਹਾਡੀ ਅਗਲੀ ਮਨਪਸੰਦ ਥਾਂ ਲੱਭਣ ਲਈ।",bookingDisclaimer:"ਇਸ ਸਰਵਰ ਸੈਸ਼ਨ ਵਿੱਚ ਬਣੀਆਂ ਪ੍ਰੀ-ਬੁਕਿੰਗਾਂ ਹੀ ਇੱਥੇ ਦਿਖਦੀਆਂ ਹਨ। ਸਰਵਰ ਮੁੜ ਚੱਲਣ 'ਤੇ ਡੈਮੋ ਡਾਟਾ ਮਿਟ ਜਾਂਦਾ ਹੈ।",safetyNotice:"ਸੁਰੱਖਿਆ ਜਾਣਕਾਰੀ ਦੀ ਸੁਤੰਤਰ ਤਸਦੀਕ ਨਹੀਂ ਹੋਈ ਅਤੇ ਇਹ ਨਿੱਜੀ ਸੁਰੱਖਿਆ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ।",noHotelsSelected:"ਕੋਈ ਹੋਟਲ ਨਹੀਂ ਚੁਣਿਆ। ਤਿੰਨ ਨਮੂਨਿਆਂ ਤੱਕ ਤੁਲਨਾ ਕਰ ਸਕਦੇ ਹੋ।",cancelled:"ਰੱਦ",confirmedDemo:"ਡੈਮੋ ਪੱਕਾ"}
    };
    for (const [language, entries] of Object.entries(extraPageText)) {
        Object.assign(translations[language], entries);
    }
    const safetyText = {
        kn: {reception:"24/7 ಸ್ವಾಗತ",cctv:"ಸಾಮಾನ್ಯ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸಿಸಿಟಿವಿ",secureEntry:"ಸುರಕ್ಷಿತ ಪ್ರವೇಶ ವ್ಯವಸ್ಥೆ",wellLit:"ಬೆಳಕಿರುವ ಸಾಮಾನ್ಯ ಪ್ರದೇಶಗಳು",emergencyContact:"ತುರ್ತು ಸಂಪರ್ಕ ಪಟ್ಟಿ",trainedSecurity:"ತರಬೇತಿ ಪಡೆದ ಹೋಟೆಲ್ ಭದ್ರತಾ ಸಿಬ್ಬಂದಿ"},
        hi: {reception:"24/7 रिसेप्शन",cctv:"सामान्य क्षेत्रों में CCTV",secureEntry:"सुरक्षित प्रवेश प्रणाली",wellLit:"अच्छी रोशनी वाले सामान्य क्षेत्र",emergencyContact:"आपातकालीन संपर्क सूचीबद्ध",trainedSecurity:"प्रशिक्षित होटल सुरक्षा कर्मचारी"},
        te: {reception:"24/7 రిసెప్షన్",cctv:"సాధారణ ప్రాంతాల్లో CCTV",secureEntry:"సురక్షిత ప్రవేశ వ్యవస్థలు",wellLit:"వెలుతురు ఉన్న సాధారణ ప్రాంతాలు",emergencyContact:"అత్యవసర సంప్రదింపు జాబితాలో ఉంది",trainedSecurity:"శిక్షణ పొందిన హోటల్ భద్రతా సిబ్బంది"},
        ta: {reception:"24/7 வரவேற்பு",cctv:"பொது இடங்களில் CCTV",secureEntry:"பாதுகாப்பான நுழைவு அமைப்புகள்",wellLit:"நன்கு வெளிச்சமுள்ள பொது இடங்கள்",emergencyContact:"அவசரத் தொடர்பு பட்டியலிடப்பட்டுள்ளது",trainedSecurity:"பயிற்சி பெற்ற ஹோட்டல் பாதுகாப்புப் பணியாளர்கள்"},
        ml: {reception:"24/7 റിസപ്ഷൻ",cctv:"പൊതു ഇടങ്ങളിൽ CCTV",secureEntry:"സുരക്ഷിത പ്രവേശന സംവിധാനം",wellLit:"വെളിച്ചമുള്ള പൊതു ഇടങ്ങൾ",emergencyContact:"അടിയന്തര ബന്ധപ്പെടൽ പട്ടികപ്പെടുത്തിയിരിക്കുന്നു",trainedSecurity:"പരിശീലനം നേടിയ ഹോട്ടൽ സുരക്ഷാ ജീവനക്കാർ"},
        mr: {reception:"24/7 स्वागत कक्ष",cctv:"सामान्य भागात CCTV",secureEntry:"सुरक्षित प्रवेश व्यवस्था",wellLit:"प्रकाशमान सामान्य भाग",emergencyContact:"आपत्कालीन संपर्क सूचीबद्ध",trainedSecurity:"प्रशिक्षित हॉटेल सुरक्षा कर्मचारी"},
        bn: {reception:"২৪/৭ অভ্যর্থনা",cctv:"সাধারণ এলাকায় CCTV",secureEntry:"নিরাপদ প্রবেশ ব্যবস্থা",wellLit:"আলোকিত সাধারণ এলাকা",emergencyContact:"জরুরি যোগাযোগ তালিকাভুক্ত",trainedSecurity:"প্রশিক্ষিত হোটেল নিরাপত্তাকর্মী"},
        gu: {reception:"24/7 રિસેપ્શન",cctv:"સામાન્ય વિસ્તારોમાં CCTV",secureEntry:"સુરક્ષિત પ્રવેશ વ્યવસ્થા",wellLit:"પ્રકાશિત સામાન્ય વિસ્તારો",emergencyContact:"કટોકટી સંપર્ક સૂચિબદ્ધ",trainedSecurity:"તાલીમ પામેલા હોટેલ સુરક્ષા કર્મચારીઓ"},
        pa: {reception:"24/7 ਰਿਸੈਪਸ਼ਨ",cctv:"ਸਾਂਝੇ ਖੇਤਰਾਂ ਵਿੱਚ CCTV",secureEntry:"ਸੁਰੱਖਿਅਤ ਦਾਖ਼ਲਾ ਪ੍ਰਣਾਲੀ",wellLit:"ਚੰਗੀ ਰੌਸ਼ਨੀ ਵਾਲੇ ਸਾਂਝੇ ਖੇਤਰ",emergencyContact:"ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ ਸੂਚੀਬੱਧ",trainedSecurity:"ਸਿਖਲਾਈ ਪ੍ਰਾਪਤ ਹੋਟਲ ਸੁਰੱਖਿਆ ਕਰਮਚਾਰੀ"}
    };
    for (const [language, entries] of Object.entries(safetyText)) {
        Object.assign(translations[language], entries);
    }
    const validationText = {
        kn: {invalidDateError:"ಚೆಕ್-ಇನ್ ಮತ್ತು ಚೆಕ್-ಔಟ್‌ಗೆ ಸರಿಯಾದ ದಿನಾಂಕಗಳನ್ನು ನಮೂದಿಸಿ.",pastDateError:"ಚೆಕ್-ಇನ್ ಭವಿಷ್ಯದ ದಿನಾಂಕವಾಗಿರಬೇಕು.",checkoutError:"ಚೆಕ್-ಔಟ್ ಚೆಕ್-ಇನ್ ನಂತರವಾಗಿರಬೇಕು.",invalidNameError:"2ರಿಂದ 80 ಅಕ್ಷರಗಳ ನಡುವಿನ ಅತಿಥಿ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",invalidPhoneError:"7ರಿಂದ 15 ಅಂಕಿಗಳ ಸರಿಯಾದ ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",invalidEmailError:"ಸರಿಯಾದ ಇಮೇಲ್ ನಮೂದಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.",invalidGuestsError:"ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ 1ರಿಂದ 12ರ ನಡುವೆ ಇರಬೇಕು.",invalidRoomsError:"ಕೊಠಡಿಗಳ ಸಂಖ್ಯೆ 1ರಿಂದ 5ರ ನಡುವೆ ಇರಬೇಕು.",genericError:"ದೋಷವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."},
        hi: {invalidNameError:"2 से 80 अक्षरों के बीच अतिथि का नाम दर्ज करें।",invalidPhoneError:"7 से 15 अंकों वाला सही फ़ोन नंबर दर्ज करें।",invalidEmailError:"सही ईमेल पता दर्ज करें या खाली छोड़ें।",invalidGuestsError:"अतिथियों की संख्या 1 से 12 के बीच होनी चाहिए।",invalidRoomsError:"कमरों की संख्या 1 से 5 के बीच होनी चाहिए।"},
        te: {invalidDateError:"చెక్-ఇన్, చెక్-అవుట్ తేదీలను సరిగ్గా నమోదు చేయండి.",pastDateError:"చెక్-ఇన్ భవిష్యత్తు తేదీగా ఉండాలి.",checkoutError:"చెక్-అవుట్ చెక్-ఇన్ తర్వాత ఉండాలి.",invalidNameError:"2 నుండి 80 అక్షరాల మధ్య అతిథి పేరును నమోదు చేయండి.",invalidPhoneError:"7 నుండి 15 అంకెల సరైన ఫోన్ నంబర్ నమోదు చేయండి.",invalidEmailError:"సరైన ఇమెయిల్ నమోదు చేయండి లేదా ఖాళీగా ఉంచండి.",invalidGuestsError:"అతిథుల సంఖ్య 1 నుండి 12 మధ్య ఉండాలి.",invalidRoomsError:"గదుల సంఖ్య 1 నుండి 5 మధ్య ఉండాలి.",genericError:"లోపం జరిగింది. మళ్లీ ప్రయత్నించండి."},
        ta: {invalidDateError:"சரியான வருகை மற்றும் புறப்பாடு தேதிகளை உள்ளிடுங்கள்.",pastDateError:"வருகை தேதி எதிர்காலத்தில் இருக்க வேண்டும்.",checkoutError:"புறப்பாடு தேதி வருகைக்குப் பிறகு இருக்க வேண்டும்.",invalidNameError:"2 முதல் 80 எழுத்துகளுக்குள் விருந்தினர் பெயரை உள்ளிடுங்கள்.",invalidPhoneError:"7 முதல் 15 இலக்கங்களைக் கொண்ட சரியான தொலைபேசி எண்ணை உள்ளிடுங்கள்.",invalidEmailError:"சரியான மின்னஞ்சலை உள்ளிடுங்கள் அல்லது காலியாக விடுங்கள்.",invalidGuestsError:"விருந்தினர்கள் எண்ணிக்கை 1 முதல் 12 வரை இருக்க வேண்டும்.",invalidRoomsError:"அறைகள் எண்ணிக்கை 1 முதல் 5 வரை இருக்க வேண்டும்.",genericError:"பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்."},
        ml: {invalidDateError:"ചെക്ക്-ഇൻ, ചെക്ക്-ഔട്ട് തീയതികൾ ശരിയായി നൽകുക.",pastDateError:"ചെക്ക്-ഇൻ ഭാവി തീയതിയായിരിക്കണം.",checkoutError:"ചെക്ക്-ഔട്ട് ചെക്ക്-ഇന്നിന് ശേഷമായിരിക്കണം.",invalidNameError:"2 മുതൽ 80 അക്ഷരങ്ങൾ വരെയുള്ള അതിഥിയുടെ പേര് നൽകുക.",invalidPhoneError:"7 മുതൽ 15 അക്കങ്ങളുള്ള ശരിയായ ഫോൺ നമ്പർ നൽകുക.",invalidEmailError:"ശരിയായ ഇമെയിൽ നൽകുക അല്ലെങ്കിൽ ശൂന്യമായി വിടുക.",invalidGuestsError:"അതിഥികളുടെ എണ്ണം 1 മുതൽ 12 വരെയായിരിക്കണം.",invalidRoomsError:"മുറികളുടെ എണ്ണം 1 മുതൽ 5 വരെയായിരിക്കണം.",genericError:"പിശക് സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കുക."},
        mr: {invalidDateError:"चेक-इन आणि चेक-आउटच्या योग्य तारखा भरा.",pastDateError:"चेक-इनची तारीख भविष्यातील असावी.",checkoutError:"चेक-आउट चेक-इननंतरचे असावे.",invalidNameError:"2 ते 80 अक्षरांमधील पाहुण्याचे नाव भरा.",invalidPhoneError:"7 ते 15 अंकांचा योग्य फोन नंबर भरा.",invalidEmailError:"योग्य ईमेल भरा किंवा रिकामे ठेवा.",invalidGuestsError:"पाहुण्यांची संख्या 1 ते 12 असावी.",invalidRoomsError:"खोल्यांची संख्या 1 ते 5 असावी.",genericError:"त्रुटी आली. पुन्हा प्रयत्न करा."},
        bn: {invalidDateError:"সঠিক চেক-ইন ও চেক-আউটের তারিখ দিন।",pastDateError:"চেক-ইনের তারিখ ভবিষ্যতের হতে হবে।",checkoutError:"চেক-আউট চেক-ইনের পরে হতে হবে।",invalidNameError:"২ থেকে ৮০ অক্ষরের মধ্যে অতিথির নাম দিন।",invalidPhoneError:"৭ থেকে ১৫ অঙ্কের সঠিক ফোন নম্বর দিন।",invalidEmailError:"সঠিক ইমেল দিন অথবা ফাঁকা রাখুন।",invalidGuestsError:"অতিথির সংখ্যা ১ থেকে ১২ হতে হবে।",invalidRoomsError:"ঘরের সংখ্যা ১ থেকে ৫ হতে হবে।",genericError:"একটি ত্রুটি হয়েছে। আবার চেষ্টা করুন।"},
        gu: {invalidDateError:"યોગ્ય ચેક-ઇન અને ચેક-આઉટ તારીખ દાખલ કરો.",pastDateError:"ચેક-ઇનની તારીખ ભવિષ્યની હોવી જોઈએ.",checkoutError:"ચેક-આઉટ ચેક-ઇન પછી હોવું જોઈએ.",invalidNameError:"2થી 80 અક્ષર વચ્ચે મહેમાનનું નામ દાખલ કરો.",invalidPhoneError:"7થી 15 અંકનો યોગ્ય ફોન નંબર દાખલ કરો.",invalidEmailError:"યોગ્ય ઇમેઇલ દાખલ કરો અથવા ખાલી રાખો.",invalidGuestsError:"મહેમાનોની સંખ્યા 1થી 12 વચ્ચે હોવી જોઈએ.",invalidRoomsError:"રૂમની સંખ્યા 1થી 5 વચ્ચે હોવી જોઈએ.",genericError:"ભૂલ થઈ. ફરી પ્રયાસ કરો."},
        pa: {invalidDateError:"ਸਹੀ ਚੈੱਕ-ਇਨ ਅਤੇ ਚੈੱਕ-ਆਉਟ ਤਾਰੀਖਾਂ ਦਿਓ।",pastDateError:"ਚੈੱਕ-ਇਨ ਦੀ ਤਾਰੀਖ ਭਵਿੱਖ ਦੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।",checkoutError:"ਚੈੱਕ-ਆਉਟ ਚੈੱਕ-ਇਨ ਤੋਂ ਬਾਅਦ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",invalidNameError:"2 ਤੋਂ 80 ਅੱਖਰਾਂ ਵਿੱਚ ਮਹਿਮਾਨ ਦਾ ਨਾਮ ਦਿਓ।",invalidPhoneError:"7 ਤੋਂ 15 ਅੰਕਾਂ ਵਾਲਾ ਸਹੀ ਫ਼ੋਨ ਨੰਬਰ ਦਿਓ।",invalidEmailError:"ਸਹੀ ਈਮੇਲ ਦਿਓ ਜਾਂ ਖਾਲੀ ਛੱਡੋ।",invalidGuestsError:"ਮਹਿਮਾਨਾਂ ਦੀ ਗਿਣਤੀ 1 ਤੋਂ 12 ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।",invalidRoomsError:"ਕਮਰਿਆਂ ਦੀ ਗਿਣਤੀ 1 ਤੋਂ 5 ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।",genericError:"ਗਲਤੀ ਆਈ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"}
    };
    for (const [language, entries] of Object.entries(validationText)) {
        Object.assign(translations[language], entries);
    }
    const coverageText = {
        te: {
            pageDescription:"మీ నగరం, బడ్జెట్ మరియు ప్రయాణ అభిరుచులకు సరిపోయే వసతిని కనుగొనండి.",
            safetyDisclaimer:"ఈ ప్రాజెక్ట్‌లోని హోటల్ భద్రతా సమాచారం నమూనా ప్రదర్శన డేటా మాత్రమే; స్వతంత్రంగా ధృవీకరించబడలేదు. వివరాలను హోటల్‌తో నిర్ధారించండి. జాబితాలోని సౌకర్యాలు వ్యక్తిగత భద్రతకు హామీ ఇవ్వవు.",
            indiaContacts:"భారతదేశం · సాధారణ సంప్రదింపులు",emergencyDisclaimer:"అత్యవసర నంబర్లు, సేవలు మారవచ్చు. ప్రస్తుత స్థానిక సంప్రదింపులను నిర్ధారించండి; ఇది అత్యవసర సేవ కాదు.",
            morePersonal:"మీ అభిరుచులకు దగ్గరగా",recommendationNote:"సరిపోలిక స్కోర్లు సాధారణ నియమాలతో లెక్కించబడతాయి; శిక్షణ పొందిన మెషీన్-లెర్నింగ్ నమూనా కాదు.",
            closeDetails:"హోటల్ వివరాలను మూసివేయండి",oneStep:"మరో అడుగు",requestBooking:"ముందస్తు బుకింగ్ అభ్యర్థన",optional:"ఐచ్ఛికం",
            cancellationPolicy:"రద్దు విధానం",selectedSafety:"భద్రత పోలిక కోసం ఎంచుకున్నారు",saveHotel:"హోటల్‌ను సేవ్ చేయండి",removeSavedHotel:"సేవ్ చేసిన హోటల్‌ను తొలగించండి",
            yourMatch:"మీకు సరిపోయేది",perNightSample:"ప్రతి రాత్రికి · నమూనా ధర",saveHint:"హోటల్ కార్డ్‌లోని హృదయ చిహ్నాన్ని నొక్కితే ఇక్కడ కనిపిస్తుంది.",
            noMatchHint:"ఎక్కువ బడ్జెట్, తక్కువ అదనపు ఎంపికలు లేదా మరో నగరాన్ని ప్రయత్నించండి.",stay:"వసతి",safetyInfo:"భద్రతా సమాచారం",
            listed:"నమూనా డేటాలో ఉంది",notListed:"నమూనా డేటాలో లేదు",contactNotVerified:"నమూనా సంప్రదింపు (ధృవీకరించలేదు):",samplePrice:"నమూనా ధర:",
            requestPreBooking:"ముందస్తు బుకింగ్ అభ్యర్థించండి",loadingDetails:"హోటల్ వివరాలు లోడ్ అవుతున్నాయి…",loadingBookings:"మీ నమూనా బుకింగ్‌లు లోడ్ అవుతున్నాయి…",
            checkingCancellation:"నమూనా రద్దు విధానం తనిఖీ అవుతోంది…",applicableCharge:"వర్తించే నమూనా రద్దు రుసుము:",bookingCancelled:"నమూనా బుకింగ్ {id} రద్దు చేయబడింది.",
            chatTry:"“గోవాలో 10000 లోపు స్విమ్మింగ్ పూల్‌తో” అని అడగండి",chatAria:"హోటల్ సహాయకుడికి సందేశం",voiceAria:"వాయిస్ ఇన్‌పుట్ ప్రారంభించండి",
            assistantName:"Staywise సహాయకుడు",assistantNote:"నియమాల ఆధారిత నమూనా · శిక్షణ పొందిన AI కాదు",assistantWelcome:"నమస్కారం! నగరం, బడ్జెట్ లేదా సౌకర్యాలతో హోటళ్లను వెతకండి. బుకింగ్, రద్దు లేదా భద్రత గురించి అడగండి. నేను సాధారణ నియమాలను ఉపయోగిస్తాను.",
            voiceCaptured:"వాయిస్ నమోదు అయింది. పరిశీలించి పంపండి.",voiceUnavailable:"వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు; సందేశాన్ని టైప్ చేయండి",useVoiceInput:"వాయిస్ ఇన్‌పుట్ ఉపయోగించండి",
            unsupportedVoiceLanguage:"ఈ భాషకు మీ బ్రౌజర్‌లో వాయిస్ గుర్తింపు మద్దతు లేదు. సందేశాన్ని టైప్ చేయవచ్చు.",micDenied:"మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. అనుమతించండి లేదా టైప్ చేయండి.",
            speechBlocked:"ఈ బ్రౌజర్ వాయిస్ గుర్తింపును నిరోధించింది. టైప్ చేయవచ్చు.",noMicrophone:"మైక్రోఫోన్ లేదు. కనెక్ట్ చేయండి లేదా టైప్ చేయండి.",
            noSpeech:"మాట గుర్తించలేదు. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.",speechNetwork:"వాయిస్ గుర్తింపుకు కనెక్ట్ కాలేదు. నెట్‌వర్క్ తనిఖీ చేయండి లేదా టైప్ చేయండి.",
            voiceStopped:"వాయిస్ ఇన్‌పుట్ ఆగింది. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.",unsupportedPlayback:"ఈ బ్రౌజర్‌లో మాటల ప్లేబ్యాక్ అందుబాటులో లేదు. పై సమాధానాన్ని చదవండి.",
            reading:"సమాధానాన్ని బిగ్గరగా చదువుతోంది…",speechPlaybackError:"మాటల ప్లేబ్యాక్ విఫలమైంది. పై సమాధానాన్ని చదవండి.",voiceEnded:"పూర్తి వాక్యం లేకుండానే వాయిస్ ఇన్‌పుట్ ముగిసింది. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.",
            microphoneRequest:"మైక్రోఫోన్ అనుమతి కోరుతోంది…",waitAssistant:"సహాయకుడు పూర్తయ్యే వరకు వేచి ఉండండి.",viewHotels:"ఈ హోటళ్లను చూడండి",assistantMatches:"సహాయకుడి హోటల్ సూచనలు",
            matchCount:"{city}లో {count} నమూనా హోటళ్లు కనుగొనబడ్డాయి.",allPrices:"అన్ని ధరలు",rating:"రేటింగ్",matching:"సరిపోలిక",
            requestFailed:"అభ్యర్థన పూర్తి కాలేదు.",serverUnavailable:"హోటల్ సర్వర్‌కు కనెక్ట్ కాలేదు.",chatUnavailable:"సహాయకుడు హోటల్ సేవకు కనెక్ట్ కాలేదు.",
            savedFailed:"ఇష్టమైనవాటిని సేవ్ చేయలేకపోయింది. బ్రౌజర్ నిల్వ సెట్టింగ్‌లను తనిఖీ చేయండి.",speechCouldNotStart:"వాయిస్ ఇన్‌పుట్ ప్రారంభం కాలేదు.",
            speechCouldNotPlay:"మాటల ప్లేబ్యాక్ ప్రారంభం కాలేదు.",categoryBudget:"బడ్జెట్ వసతి",categoryAffordable:"సరసమైన వసతి",categoryMid:"మధ్యస్థ వసతి",
            categoryPremium:"ప్రీమియం వసతి",categoryLuxury:"విలాసవంతమైన వసతి",findingStays:"మీ ప్రయాణానికి సరిపోయే వసతులను వెతుకుతోంది…",
            nearbyResultsTitle:"{city} సమీపంలోని వసతులు",nearbyResultsEyebrow:"గమ్యానికి మరింత దగ్గరగా",nearbyLoading:"బడ్జెట్ పరిమితి లేకుండా {city} సమీప హోటళ్లను చూస్తోంది…",
            savedResultsTitle:"మీరు సేవ్ చేసిన వసతులు",savedResultsEyebrow:"తర్వాత కోసం భద్రపరిచినవి",loadingSaved:"సేవ్ చేసిన వసతులను తెస్తోంది…",toDate:"వరకు",
            viewImage:"{name} దృశ్యం",womenStaff:"మహిళా సిబ్బంది అందుబాటులో ఉన్నారు",secureLocks:"సురక్షిత గది తాళాలు",transportDesk:"ధృవీకరించిన రవాణా డెస్క్",
            fromComparison:"పోలిక నుండి",speechLanguageFallback:"ఈ భాషకు ఇన్‌స్టాల్ చేసిన వాయిస్ లేదు. బ్రౌజర్ డిఫాల్ట్ వాయిస్‌ను ఉపయోగించవచ్చు.",
            voiceFailed:"వాయిస్ ఇన్‌పుట్ విఫలమైంది",voiceAlreadyActive:"వాయిస్ ఇన్‌పుట్ ఇప్పటికే నడుస్తోంది. పూర్తయ్యే వరకు వేచి ఉండండి లేదా టైప్ చేయండి.",
            stopVoiceInput:"వాయిస్ ఇన్‌పుట్ ఆపండి",finishingVoice:"వాయిస్ రికార్డింగ్ ముగుస్తోంది…",assistantRuleBased:"నియమాల ఆధారిత నమూనా",
            mainNavigation:"ప్రధాన నావిగేషన్",heroImage:"హోటల్ లాబీ దృశ్యం",askAssistant:"Staywise‌ను అడగండి",voiceStopTitle:"వాయిస్ ఇన్‌పుట్ ఆపండి",
            guestsUnit:"అతిథులు",roomsUnit:"గదులు",errorLabel:"లోపం",noHotelsMessage:"హోటళ్లు కనబడలేదు.",requestError:"అభ్యర్థన పూర్తి చేయలేకపోయింది."
        },
        ta: {
            pageDescription:"உங்கள் நகரம், பட்ஜெட் மற்றும் பயண விருப்பங்களுக்கு ஏற்ற தங்குமிடத்தைக் கண்டறியுங்கள்.",
            safetyDisclaimer:"இந்தத் திட்டத்தின் ஹோட்டல் பாதுகாப்புத் தகவல்கள் மாதிரி விளக்கத் தரவுகள்; சுயமாகச் சரிபார்க்கப்படவில்லை. விவரங்களை ஹோட்டலிடம் உறுதிப்படுத்துங்கள். பட்டியலிடப்பட்ட வசதிகள் தனிப்பட்ட பாதுகாப்புக்கு உத்தரவாதமல்ல.",
            indiaContacts:"இந்தியா · பொதுத் தொடர்புகள்",emergencyDisclaimer:"அவசர எண்களும் சேவைகளும் மாறலாம். தற்போதைய உள்ளூர் தொடர்புகளை உறுதிப்படுத்துங்கள்; இது அவசரச் சேவை அல்ல.",
            morePersonal:"உங்கள் விருப்பங்களுக்கு நெருக்கமாக",recommendationNote:"பொருத்த மதிப்பெண்கள் எளிய விதிகளால் கணக்கிடப்படுகின்றன; பயிற்சியளிக்கப்பட்ட இயந்திரக் கற்றல் மாதிரி அல்ல.",
            closeDetails:"ஹோட்டல் விவரங்களை மூடுங்கள்",oneStep:"இன்னும் ஒரு படி",requestBooking:"முன்பதிவு கோரிக்கை",optional:"விருப்பத்தேர்வு",
            cancellationPolicy:"ரத்து கொள்கை",selectedSafety:"பாதுகாப்பு ஒப்பீட்டிற்குத் தேர்ந்தெடுக்கப்பட்டது",saveHotel:"ஹோட்டலைச் சேமிக்கவும்",removeSavedHotel:"சேமித்த ஹோட்டலை நீக்கவும்",
            yourMatch:"உங்களுக்கான பொருத்தம்",perNightSample:"ஒரு இரவுக்கு · மாதிரி விலை",saveHint:"ஹோட்டல் அட்டையிலுள்ள இதயத்தைத் தட்டினால் அது இங்கே தோன்றும்.",
            noMatchHint:"அதிக பட்ஜெட், குறைந்த வசதிகள் அல்லது வேறு நகரத்தை முயற்சிக்கவும்.",stay:"தங்குமிடம்",safetyInfo:"பாதுகாப்புத் தகவல்",
            listed:"மாதிரித் தரவில் உள்ளது",notListed:"மாதிரித் தரவில் இல்லை",contactNotVerified:"மாதிரித் தொடர்பு (சரிபார்க்கப்படவில்லை):",samplePrice:"மாதிரி விலை:",
            requestPreBooking:"முன்பதிவைக் கோருங்கள்",loadingDetails:"ஹோட்டல் விவரங்கள் ஏற்றப்படுகின்றன…",loadingBookings:"உங்கள் மாதிரி முன்பதிவுகள் ஏற்றப்படுகின்றன…",
            checkingCancellation:"மாதிரி ரத்து கொள்கை சரிபார்க்கப்படுகிறது…",applicableCharge:"பொருந்தும் மாதிரி ரத்து கட்டணம்:",bookingCancelled:"மாதிரி முன்பதிவு {id} ரத்து செய்யப்பட்டது.",
            chatTry:"“கோவாவில் 10000-க்குள் நீச்சல் குளத்துடன்” என்று கேளுங்கள்",chatAria:"ஹோட்டல் உதவியாளருக்கு செய்தி",voiceAria:"குரல் உள்ளீட்டைத் தொடங்குங்கள்",
            assistantName:"Staywise உதவியாளர்",assistantNote:"விதி அடிப்படையிலான மாதிரி · பயிற்சியளிக்கப்பட்ட AI அல்ல",assistantWelcome:"வணக்கம்! நகரம், பட்ஜெட் அல்லது வசதிகளைக் கொண்டு ஹோட்டல்களைத் தேடுங்கள். முன்பதிவு, ரத்து அல்லது பாதுகாப்பைப் பற்றியும் கேட்கலாம். நான் எளிய விதிகளைப் பயன்படுத்துகிறேன்.",
            voiceCaptured:"குரல் பதிவு செய்யப்பட்டது. சரிபார்த்து அனுப்புங்கள்.",voiceUnavailable:"குரல் உள்ளீடு இல்லை; செய்தியைத் தட்டச்சு செய்யுங்கள்",useVoiceInput:"குரல் உள்ளீட்டைப் பயன்படுத்துங்கள்",
            unsupportedVoiceLanguage:"உங்கள் உலாவியில் இந்த மொழிக்கான குரல் அறிதல் இல்லை. செய்தியைத் தட்டச்சு செய்யலாம்.",micDenied:"ஒலிவாங்கி அனுமதி மறுக்கப்பட்டது. அனுமதிக்கவும் அல்லது தட்டச்சு செய்யவும்.",
            speechBlocked:"இந்த உலாவி குரல் அறிதலைத் தடுத்துள்ளது. தட்டச்சு செய்யலாம்.",noMicrophone:"ஒலிவாங்கி இல்லை. இணைக்கவும் அல்லது தட்டச்சு செய்யவும்.",
            noSpeech:"பேச்சு கண்டறியப்படவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",speechNetwork:"குரல் அறிதலுடன் இணைக்க முடியவில்லை. இணைப்பைச் சரிபார்க்கவும் அல்லது தட்டச்சு செய்யவும்.",
            voiceStopped:"குரல் உள்ளீடு நிறுத்தப்பட்டது. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",unsupportedPlayback:"இந்த உலாவியில் பேச்சு ஒலிபரப்பு இல்லை. மேலுள்ள பதிலைப் படிக்கலாம்.",
            reading:"பதிலை உரக்கப் படிக்கிறது…",speechPlaybackError:"பேச்சு ஒலிபரப்பு தோல்வியடைந்தது. மேலுள்ள பதிலைப் படிக்கலாம்.",voiceEnded:"முழுமையான சொற்றொடரின்றி குரல் உள்ளீடு முடிந்தது. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",
            microphoneRequest:"ஒலிவாங்கி அனுமதி கோரப்படுகிறது…",waitAssistant:"உதவியாளர் முடிக்கும் வரை காத்திருக்கவும்.",viewHotels:"இந்த ஹோட்டல்களைப் பாருங்கள்",assistantMatches:"உதவியாளரின் ஹோட்டல் பரிந்துரைகள்",
            matchCount:"{city}-இல் {count} மாதிரி ஹோட்டல்கள் கிடைத்தன.",allPrices:"எல்லா விலைகளும்",rating:"மதிப்பீடு",matching:"பொருத்தம்",
            requestFailed:"கோரிக்கையை நிறைவேற்ற முடியவில்லை.",serverUnavailable:"ஹோட்டல் சேவையகத்துடன் இணைக்க முடியவில்லை.",chatUnavailable:"உதவியாளரால் ஹோட்டல் சேவையுடன் இணைக்க முடியவில்லை.",
            savedFailed:"விருப்பங்களைச் சேமிக்க முடியவில்லை. உலாவி சேமிப்பக அமைப்புகளைச் சரிபார்க்கவும்.",speechCouldNotStart:"குரல் உள்ளீட்டைத் தொடங்க முடியவில்லை.",
            speechCouldNotPlay:"பேச்சு ஒலிபரப்பைத் தொடங்க முடியவில்லை.",categoryBudget:"பட்ஜெட் தங்குமிடம்",categoryAffordable:"குறைந்த செலவு தங்குமிடம்",categoryMid:"நடுத்தரத் தங்குமிடம்",
            categoryPremium:"பிரீமியம் தங்குமிடம்",categoryLuxury:"ஆடம்பரத் தங்குமிடம்",findingStays:"உங்கள் பயணத்திற்குப் பொருத்தமான தங்குமிடங்களைத் தேடுகிறது…",
            nearbyResultsTitle:"{city} அருகிலுள்ள தங்குமிடங்கள்",nearbyResultsEyebrow:"இலக்கிற்கு இன்னும் அருகில்",nearbyLoading:"பட்ஜெட் வரம்பின்றி {city} அருகிலுள்ள ஹோட்டல்களைப் பார்க்கிறது…",
            savedResultsTitle:"நீங்கள் சேமித்த தங்குமிடங்கள்",savedResultsEyebrow:"பிறகு பார்க்கச் சேமித்தவை",loadingSaved:"சேமித்த தங்குமிடங்களைப் பெறுகிறது…",toDate:"முதல்",
            viewImage:"{name} காட்சி",womenStaff:"பெண் பணியாளர்கள் உள்ளனர்",secureLocks:"பாதுகாப்பான அறைப் பூட்டுகள்",transportDesk:"சரிபார்க்கப்பட்ட போக்குவரத்து மையம்",
            fromComparison:"ஒப்பீட்டிலிருந்து",speechLanguageFallback:"இந்த மொழிக்கான குரல் நிறுவப்படவில்லை. உலாவி இயல்புநிலைக் குரலைப் பயன்படுத்தலாம்.",
            voiceFailed:"குரல் உள்ளீடு தோல்வியடைந்தது",voiceAlreadyActive:"குரல் உள்ளீடு ஏற்கனவே செயலில் உள்ளது. முடியும் வரை காத்திருக்கவும் அல்லது தட்டச்சு செய்யவும்.",
            stopVoiceInput:"குரல் உள்ளீட்டை நிறுத்துங்கள்",finishingVoice:"குரல் பதிவு முடிகிறது…",assistantRuleBased:"விதி அடிப்படையிலான மாதிரி",
            mainNavigation:"முதன்மை வழிசெலுத்தல்",heroImage:"ஹோட்டல் வரவேற்பறைக் காட்சி",askAssistant:"Staywise-ஐக் கேளுங்கள்",voiceStopTitle:"குரல் உள்ளீட்டை நிறுத்துங்கள்",
            guestsUnit:"விருந்தினர்கள்",roomsUnit:"அறைகள்",errorLabel:"பிழை",noHotelsMessage:"ஹோட்டல்கள் எதுவும் கிடைக்கவில்லை.",requestError:"கோரிக்கையை நிறைவேற்ற முடியவில்லை."
        },
        ml: {
            pageDescription:"നിങ്ങളുടെ നഗരത്തിനും ബജറ്റിനും യാത്രാ താൽപ്പര്യങ്ങൾക്കും അനുയോജ്യമായ താമസം കണ്ടെത്തൂ.",
            safetyDisclaimer:"ഈ പദ്ധതിയിലെ ഹോട്ടൽ സുരക്ഷാ വിവരങ്ങൾ മാതൃകാ പ്രദർശന ഡാറ്റയാണ്; സ്വതന്ത്രമായി പരിശോധിച്ചിട്ടില്ല. ഹോട്ടലുമായി വിവരങ്ങൾ ഉറപ്പാക്കുക. പട്ടികപ്പെടുത്തിയ സൗകര്യങ്ങൾ വ്യക്തിഗത സുരക്ഷ ഉറപ്പാക്കുന്നില്ല.",
            indiaContacts:"ഇന്ത്യ · പൊതുവായ ബന്ധപ്പെടൽ",emergencyDisclaimer:"അടിയന്തര നമ്പറുകളും സേവനങ്ങളും മാറാം. നിലവിലെ പ്രാദേശിക വിവരങ്ങൾ ഉറപ്പാക്കുക; ഇത് അടിയന്തര സേവനമല്ല.",
            morePersonal:"നിങ്ങളുടെ ഇഷ്ടങ്ങൾക്ക് കൂടുതൽ അനുയോജ്യം",recommendationNote:"പൊരുത്ത സ്കോറുകൾ ലളിതമായ നിയമങ്ങളിലാണ്; പരിശീലിപ്പിച്ച മെഷീൻ-ലേണിംഗ് മാതൃകയല്ല.",
            closeDetails:"ഹോട്ടൽ വിവരങ്ങൾ അടയ്ക്കുക",oneStep:"ഒരു പടി കൂടി",requestBooking:"മുൻകൂർ ബുക്കിംഗ് അഭ്യർത്ഥിക്കുക",optional:"ഐച്ഛികം",
            cancellationPolicy:"റദ്ദാക്കൽ നയം",selectedSafety:"സുരക്ഷാ താരതമ്യത്തിനായി തിരഞ്ഞെടുത്തു",saveHotel:"ഹോട്ടൽ സൂക്ഷിക്കുക",removeSavedHotel:"സൂക്ഷിച്ച ഹോട്ടൽ നീക്കുക",
            yourMatch:"നിങ്ങൾക്ക് അനുയോജ്യം",perNightSample:"ഒരു രാത്രിക്ക് · മാതൃകാ വില",saveHint:"ഹോട്ടൽ കാർഡിലെ ഹൃദയ ചിഹ്നം അമർത്തിയാൽ ഇവിടെ കാണാം.",
            noMatchHint:"കൂടുതൽ ബജറ്റ്, കുറച്ച് സൗകര്യങ്ങൾ, അല്ലെങ്കിൽ മറ്റൊരു നഗരം പരീക്ഷിക്കുക.",stay:"താമസം",safetyInfo:"സുരക്ഷാ വിവരം",
            listed:"മാതൃകാ ഡാറ്റയിൽ പട്ടികപ്പെടുത്തിയിട്ടുണ്ട്",notListed:"മാതൃകാ ഡാറ്റയിൽ പട്ടികപ്പെടുത്തിയിട്ടില്ല",contactNotVerified:"മാതൃകാ ബന്ധപ്പെടൽ (പരിശോധിച്ചിട്ടില്ല):",samplePrice:"മാതൃകാ വില:",
            requestPreBooking:"മുൻകൂർ ബുക്കിംഗ് അഭ്യർത്ഥിക്കുക",loadingDetails:"ഹോട്ടൽ വിവരങ്ങൾ ലോഡ് ചെയ്യുന്നു…",loadingBookings:"നിങ്ങളുടെ മാതൃകാ ബുക്കിംഗുകൾ ലോഡ് ചെയ്യുന്നു…",
            checkingCancellation:"മാതൃകാ റദ്ദാക്കൽ നയം പരിശോധിക്കുന്നു…",applicableCharge:"ബാധകമായ മാതൃകാ റദ്ദാക്കൽ ചാർജ്:",bookingCancelled:"മാതൃകാ ബുക്കിംഗ് {id} റദ്ദാക്കി.",
            chatTry:"“ഗോവയിൽ 10000-ൽ താഴെ നീന്തൽക്കുളത്തോടെ” എന്ന് ചോദിക്കൂ",chatAria:"ഹോട്ടൽ സഹായിക്ക് സന്ദേശം",voiceAria:"ശബ്ദ ഇൻപുട്ട് ആരംഭിക്കുക",
            assistantName:"Staywise സഹായി",assistantNote:"നിയമാധിഷ്ഠിത മാതൃക · പരിശീലിപ്പിച്ച AI അല്ല",assistantWelcome:"നമസ്കാരം! നഗരം, ബജറ്റ്, സൗകര്യങ്ങൾ എന്നിവ ഉപയോഗിച്ച് ഹോട്ടലുകൾ തിരയൂ. ബുക്കിംഗ്, റദ്ദാക്കൽ, സുരക്ഷ എന്നിവയെക്കുറിച്ചും ചോദിക്കാം. ഞാൻ ലളിതമായ നിയമങ്ങളാണ് ഉപയോഗിക്കുന്നത്.",
            voiceCaptured:"ശബ്ദം രേഖപ്പെടുത്തി. പരിശോധിച്ച് അയയ്ക്കൂ.",voiceUnavailable:"ശബ്ദ ഇൻപുട്ട് ലഭ്യമല്ല; സന്ദേശം ടൈപ്പ് ചെയ്യൂ",useVoiceInput:"ശബ്ദ ഇൻപുട്ട് ഉപയോഗിക്കുക",
            unsupportedVoiceLanguage:"നിങ്ങളുടെ ബ്രൗസറിൽ ഈ ഭാഷയ്ക്ക് ശബ്ദ തിരിച്ചറിയൽ പിന്തുണയില്ല. ടൈപ്പ് ചെയ്യാം.",micDenied:"മൈക്രോഫോൺ അനുമതി നിരസിച്ചു. അനുമതി നൽകുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.",
            speechBlocked:"ഈ ബ്രൗസർ ശബ്ദ തിരിച്ചറിയൽ തടഞ്ഞു. ടൈപ്പ് ചെയ്യാം.",noMicrophone:"മൈക്രോഫോൺ ലഭ്യമല്ല. ബന്ധിപ്പിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.",
            noSpeech:"ശബ്ദം കണ്ടെത്തിയില്ല. വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.",speechNetwork:"ശബ്ദ തിരിച്ചറിയലുമായി ബന്ധപ്പെടാനായില്ല. കണക്ഷൻ പരിശോധിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.",
            voiceStopped:"ശബ്ദ ഇൻപുട്ട് നിർത്തി. വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.",unsupportedPlayback:"ഈ ബ്രൗസറിൽ ശബ്ദ പ്ലേബാക്ക് ലഭ്യമല്ല. മുകളിലെ മറുപടി വായിക്കാം.",
            reading:"മറുപടി ഉച്ചത്തിൽ വായിക്കുന്നു…",speechPlaybackError:"ശബ്ദ പ്ലേബാക്ക് പരാജയപ്പെട്ടു. മുകളിലെ മറുപടി വായിക്കാം.",voiceEnded:"പൂർണ്ണ വാക്യമില്ലാതെ ശബ്ദ ഇൻപുട്ട് അവസാനിച്ചു. വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.",
            microphoneRequest:"മൈക്രോഫോൺ അനുമതി ചോദിക്കുന്നു…",waitAssistant:"സഹായി പൂർത്തിയാക്കുന്നത് വരെ കാത്തിരിക്കുക.",viewHotels:"ഈ ഹോട്ടലുകൾ കാണുക",assistantMatches:"സഹായിയുടെ ഹോട്ടൽ നിർദ്ദേശങ്ങൾ",
            matchCount:"{city}-ൽ {count} മാതൃകാ ഹോട്ടലുകൾ കണ്ടെത്തി.",allPrices:"എല്ലാ വിലകളും",rating:"റേറ്റിംഗ്",matching:"പൊരുത്തം",
            requestFailed:"അഭ്യർത്ഥന പൂർത്തിയാക്കാനായില്ല.",serverUnavailable:"ഹോട്ടൽ സെർവറുമായി ബന്ധപ്പെടാനായില്ല.",chatUnavailable:"സഹായിക്ക് ഹോട്ടൽ സേവനവുമായി ബന്ധപ്പെടാനായില്ല.",
            savedFailed:"ഇഷ്ടങ്ങൾ സൂക്ഷിക്കാനായില്ല. ബ്രൗസർ സംഭരണ ക്രമീകരണം പരിശോധിക്കുക.",speechCouldNotStart:"ശബ്ദ ഇൻപുട്ട് ആരംഭിക്കാനായില്ല.",
            speechCouldNotPlay:"ശബ്ദ പ്ലേബാക്ക് ആരംഭിക്കാനായില്ല.",categoryBudget:"ബജറ്റ് താമസം",categoryAffordable:"താങ്ങാവുന്ന താമസം",categoryMid:"ഇടത്തരം താമസം",
            categoryPremium:"പ്രീമിയം താമസം",categoryLuxury:"ആഡംബര താമസം",findingStays:"നിങ്ങളുടെ യാത്രയ്ക്ക് അനുയോജ്യമായ താമസങ്ങൾ തിരയുന്നു…",
            nearbyResultsTitle:"{city}-ന് സമീപമുള്ള താമസങ്ങൾ",nearbyResultsEyebrow:"ലക്ഷ്യസ്ഥാനത്തിന് അടുത്ത്",nearbyLoading:"ബജറ്റ് പരിധിയില്ലാതെ {city}-ന് സമീപമുള്ള ഹോട്ടലുകൾ പരിശോധിക്കുന്നു…",
            savedResultsTitle:"നിങ്ങൾ സൂക്ഷിച്ച താമസങ്ങൾ",savedResultsEyebrow:"പിന്നീട് കാണാൻ സൂക്ഷിച്ചത്",loadingSaved:"സൂക്ഷിച്ച താമസങ്ങൾ ശേഖരിക്കുന്നു…",toDate:"മുതൽ",
            viewImage:"{name}-ന്റെ ദൃശ്യം",womenStaff:"വനിതാ ജീവനക്കാർ ലഭ്യമാണ്",secureLocks:"സുരക്ഷിത മുറി പൂട്ടുകൾ",transportDesk:"പരിശോധിച്ച ഗതാഗത ഡെസ്ക്",
            fromComparison:"താരതമ്യത്തിൽ നിന്ന്",speechLanguageFallback:"ഈ ഭാഷയ്ക്കായി വോയ്സ് ഇൻസ്റ്റാൾ ചെയ്തിട്ടില്ല. ബ്രൗസർ സ്ഥിര വോയ്സ് ഉപയോഗിച്ചേക്കാം.",
            voiceFailed:"ശബ്ദ ഇൻപുട്ട് പരാജയപ്പെട്ടു",voiceAlreadyActive:"ശബ്ദ ഇൻപുട്ട് ഇതിനകം സജീവമാണ്. പൂർത്തിയാകുന്നത് വരെ കാത്തിരിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.",
            stopVoiceInput:"ശബ്ദ ഇൻപുട്ട് നിർത്തുക",finishingVoice:"ശബ്ദ റെക്കോർഡിംഗ് അവസാനിപ്പിക്കുന്നു…",assistantRuleBased:"നിയമാധിഷ്ഠിത മാതൃക",
            mainNavigation:"പ്രധാന നാവിഗേഷൻ",heroImage:"ഹോട്ടൽ ലോബിയുടെ ദൃശ്യം",askAssistant:"Staywise-നോട് ചോദിക്കുക",voiceStopTitle:"ശബ്ദ ഇൻപുട്ട് നിർത്തുക",
            guestsUnit:"അതിഥികൾ",roomsUnit:"മുറികൾ",errorLabel:"പിശക്",noHotelsMessage:"ഹോട്ടലുകളൊന്നും കണ്ടെത്തിയില്ല.",requestError:"അഭ്യർത്ഥന പൂർത്തിയാക്കാനായില്ല."
        },
        mr: {
            pageDescription:"तुमचे शहर, बजेट आणि प्रवासाच्या आवडीनुसार निवास शोधा.",safetyDisclaimer:"या प्रकल्पातील हॉटेल सुरक्षा माहिती ही केवळ प्रात्यक्षिक नमुना माहिती आहे; स्वतंत्रपणे पडताळलेली नाही. तपशील हॉटेलकडून निश्चित करा. सूचीतील सुविधा वैयक्तिक सुरक्षिततेची हमी देत नाहीत.",
            indiaContacts:"भारत · सामान्य संपर्क",emergencyDisclaimer:"आपत्कालीन क्रमांक व सेवा बदलू शकतात. सध्याचे स्थानिक संपर्क तपासा; ही आपत्कालीन सेवा नाही.",morePersonal:"तुमच्या आवडीनुसार आणखी",recommendationNote:"जुळणीचे गुण साध्या नियमांनी मोजले जातात; हे प्रशिक्षित मशीन-लर्निंग मॉडेल नाही.",
            closeDetails:"हॉटेलचे तपशील बंद करा",oneStep:"आणखी एक पाऊल",requestBooking:"आगाऊ बुकिंगची विनंती",optional:"ऐच्छिक",cancellationPolicy:"रद्द करण्याचे धोरण",
            selectedSafety:"सुरक्षा तुलनेसाठी निवडले",saveHotel:"हॉटेल जतन करा",removeSavedHotel:"जतन केलेले हॉटेल काढा",yourMatch:"तुमच्यासाठी जुळलेले",
            perNightSample:"प्रति रात्र · नमुना किंमत",saveHint:"हॉटेल कार्डवरील हृदयावर टॅप करा; ते येथे दिसेल.",noMatchHint:"अधिक बजेट, कमी सुविधा किंवा दुसरे शहर वापरून पाहा.",
            stay:"निवास",safetyInfo:"सुरक्षा माहिती",listed:"नमुना डेटामध्ये सूचीबद्ध",notListed:"नमुना डेटामध्ये सूचीबद्ध नाही",contactNotVerified:"नमुना संपर्क (पडताळलेला नाही):",
            samplePrice:"नमुना किंमत:",requestPreBooking:"आगाऊ बुकिंगची विनंती करा",loadingDetails:"हॉटेलचे तपशील लोड होत आहेत…",loadingBookings:"तुमची नमुना बुकिंग लोड होत आहेत…",
            checkingCancellation:"नमुना रद्द धोरण तपासत आहे…",applicableCharge:"लागू नमुना रद्द शुल्क:",bookingCancelled:"नमुना बुकिंग {id} रद्द झाले.",
            chatTry:"“गोव्यात 10000 पेक्षा कमी आणि स्विमिंग पूल” विचारा",chatAria:"हॉटेल सहाय्यकाला संदेश",voiceAria:"आवाज इनपुट सुरू करा",assistantName:"Staywise सहाय्यक",
            assistantNote:"नियमाधारित डेमो · प्रशिक्षित AI नाही",assistantWelcome:"नमस्कार! शहर, बजेट किंवा सुविधांनुसार हॉटेल शोधा. बुकिंग, रद्द करणे किंवा सुरक्षिततेबद्दलही विचारा. मी सोपे नियम वापरतो.",
            voiceCaptured:"आवाज नोंदवला. तपासा किंवा पाठवा.",voiceUnavailable:"आवाज इनपुट उपलब्ध नाही; संदेश टाइप करा",useVoiceInput:"आवाज इनपुट वापरा",
            unsupportedVoiceLanguage:"या भाषेसाठी तुमच्या ब्राउझरमध्ये आवाज ओळख समर्थित नाही. संदेश टाइप करू शकता.",micDenied:"मायक्रोफोनची परवानगी नाकारली. परवानगी द्या किंवा टाइप करा.",
            speechBlocked:"या ब्राउझरने आवाज ओळख रोखली आहे. टाइप करू शकता.",noMicrophone:"मायक्रोफोन उपलब्ध नाही. जोडा किंवा टाइप करा.",noSpeech:"आवाज आढळला नाही. पुन्हा प्रयत्न करा किंवा टाइप करा.",
            speechNetwork:"आवाज ओळख सेवेशी जोडता आले नाही. कनेक्शन तपासा किंवा टाइप करा.",voiceStopped:"आवाज इनपुट थांबवला. पुन्हा प्रयत्न करा किंवा टाइप करा.",
            unsupportedPlayback:"या ब्राउझरमध्ये आवाज वाचन उपलब्ध नाही. वरील उत्तर वाचा.",reading:"उत्तर मोठ्याने वाचत आहे…",speechPlaybackError:"आवाज वाचन अयशस्वी. वरील उत्तर वाचा.",
            voiceEnded:"पूर्ण वाक्याशिवाय आवाज इनपुट संपला. पुन्हा प्रयत्न करा किंवा टाइप करा.",microphoneRequest:"मायक्रोफोनची परवानगी मागत आहे…",waitAssistant:"सहाय्यकाचे काम पूर्ण होईपर्यंत थांबा.",
            viewHotels:"ही हॉटेल्स पहा",assistantMatches:"सहाय्यकाच्या हॉटेल सूचना",matchCount:"{city} मध्ये {count} नमुना हॉटेल्स सापडली.",allPrices:"सर्व किंमती",rating:"रेटिंग",matching:"जुळणी",
            requestFailed:"विनंती पूर्ण झाली नाही.",serverUnavailable:"हॉटेल सर्व्हरशी जोडता आले नाही.",chatUnavailable:"सहाय्यक हॉटेल सेवेशी जोडू शकला नाही.",
            savedFailed:"आवडती ठिकाणे जतन करता आली नाहीत. ब्राउझर संचयन तपासा.",speechCouldNotStart:"आवाज इनपुट सुरू करता आला नाही.",speechCouldNotPlay:"आवाज वाचन सुरू करता आले नाही.",
            categoryBudget:"बजेट निवास",categoryAffordable:"परवडणारा निवास",categoryMid:"मध्यम श्रेणी निवास",categoryPremium:"प्रीमियम निवास",categoryLuxury:"लक्झरी निवास",
            findingStays:"तुमच्या प्रवासासाठी योग्य निवास शोधत आहे…",nearbyResultsTitle:"{city} जवळचे निवास",nearbyResultsEyebrow:"गंतव्याच्या आणखी जवळ",
            nearbyLoading:"बजेट मर्यादेशिवाय {city} जवळची हॉटेल्स पाहत आहे…",savedResultsTitle:"तुम्ही जतन केलेले निवास",savedResultsEyebrow:"नंतरसाठी जतन केलेले",
            loadingSaved:"जतन केलेले निवास आणत आहे…",toDate:"ते",viewImage:"{name} चे दृश्य",womenStaff:"महिला कर्मचारी उपलब्ध",secureLocks:"सुरक्षित खोलीची कुलपे",transportDesk:"पडताळलेले वाहतूक केंद्र",
            fromComparison:"तुलनेतून",speechLanguageFallback:"या भाषेसाठी आवाज स्थापित नाही. ब्राउझरचा डीफॉल्ट आवाज वापरला जाऊ शकतो.",voiceFailed:"आवाज इनपुट अयशस्वी",
            voiceAlreadyActive:"आवाज इनपुट आधीच सुरू आहे. पूर्ण होईपर्यंत थांबा किंवा टाइप करा.",stopVoiceInput:"आवाज इनपुट थांबवा",finishingVoice:"आवाज नोंदणी पूर्ण होत आहे…",
            assistantRuleBased:"नियमाधारित डेमो",mainNavigation:"मुख्य नेव्हिगेशन",heroImage:"हॉटेल लॉबीचे दृश्य",askAssistant:"Staywise ला विचारा",
            voiceStopTitle:"आवाज इनपुट थांबवा",guestsUnit:"पाहुणे",roomsUnit:"खोल्या",errorLabel:"त्रुटी",noHotelsMessage:"हॉटेल्स सापडली नाहीत.",requestError:"विनंती पूर्ण करता आली नाही."
        },
        bn: {
            pageDescription:"আপনার শহর, বাজেট ও ভ্রমণের পছন্দ অনুযায়ী থাকার জায়গা খুঁজুন।",safetyDisclaimer:"এই প্রকল্পের হোটেল-নিরাপত্তার তথ্য নমুনা প্রদর্শনী ডেটা; স্বাধীনভাবে যাচাই করা হয়নি। হোটেলের সঙ্গে তথ্য নিশ্চিত করুন। তালিকাভুক্ত সুবিধা ব্যক্তিগত নিরাপত্তার নিশ্চয়তা দেয় না।",
            indiaContacts:"ভারত · সাধারণ যোগাযোগ",emergencyDisclaimer:"জরুরি নম্বর ও পরিষেবা বদলাতে পারে। বর্তমান স্থানীয় যোগাযোগ নিশ্চিত করুন; এটি জরুরি পরিষেবা নয়।",morePersonal:"আপনার পছন্দের আরও কাছাকাছি",
            recommendationNote:"মিলের স্কোর সাধারণ নিয়মে তৈরি হয়; এটি প্রশিক্ষিত মেশিন-লার্নিং মডেল নয়।",closeDetails:"হোটেলের বিবরণ বন্ধ করুন",oneStep:"আর এক ধাপ",
            requestBooking:"প্রি-বুকিংয়ের অনুরোধ",optional:"ঐচ্ছিক",cancellationPolicy:"বাতিলের নীতি",selectedSafety:"নিরাপত্তা তুলনার জন্য নির্বাচিত",
            saveHotel:"হোটেল সংরক্ষণ করুন",removeSavedHotel:"সংরক্ষিত হোটেল সরান",yourMatch:"আপনার সঙ্গে মানানসই",perNightSample:"প্রতি রাত · নমুনা মূল্য",
            saveHint:"হোটেল কার্ডের হৃদয় চিহ্নে ট্যাপ করলে এটি এখানে থাকবে।",noMatchHint:"বাজেট বাড়ান, সুবিধা কমান বা অন্য শহর চেষ্টা করুন।",stay:"থাকার জায়গা",
            safetyInfo:"নিরাপত্তার তথ্য",listed:"নমুনা ডেটায় তালিকাভুক্ত",notListed:"নমুনা ডেটায় তালিকাভুক্ত নয়",contactNotVerified:"নমুনা যোগাযোগ (যাচাই করা নয়):",
            samplePrice:"নমুনা মূল্য:",requestPreBooking:"প্রি-বুকিংয়ের অনুরোধ করুন",loadingDetails:"হোটেলের বিবরণ লোড হচ্ছে…",loadingBookings:"আপনার নমুনা বুকিং লোড হচ্ছে…",
            checkingCancellation:"নমুনা বাতিলের নীতি পরীক্ষা হচ্ছে…",applicableCharge:"প্রযোজ্য নমুনা বাতিলের চার্জ:",bookingCancelled:"নমুনা বুকিং {id} বাতিল হয়েছে।",
            chatTry:"“গোয়ায় 10000-এর নিচে সুইমিং পুলসহ” জিজ্ঞাসা করুন",chatAria:"হোটেল সহকারীকে বার্তা",voiceAria:"ভয়েস ইনপুট শুরু করুন",
            assistantName:"Staywise সহকারী",assistantNote:"নিয়মভিত্তিক ডেমো · প্রশিক্ষিত AI নয়",assistantWelcome:"নমস্কার! শহর, বাজেট বা সুবিধা দিয়ে হোটেল খুঁজুন। বুকিং, বাতিল বা নিরাপত্তা নিয়েও জিজ্ঞাসা করুন। আমি সাধারণ নিয়ম ব্যবহার করি।",
            voiceCaptured:"কথা রেকর্ড হয়েছে। দেখে পাঠান।",voiceUnavailable:"ভয়েস ইনপুট নেই; বার্তা টাইপ করুন",useVoiceInput:"ভয়েস ইনপুট ব্যবহার করুন",
            unsupportedVoiceLanguage:"আপনার ব্রাউজারে এই ভাষার ভয়েস শনাক্তকরণ সমর্থিত নয়। টাইপ করে বার্তা পাঠাতে পারেন।",micDenied:"মাইক্রোফোনের অনুমতি দেওয়া হয়নি। অনুমতি দিন অথবা টাইপ করুন।",
            speechBlocked:"এই ব্রাউজার ভয়েস শনাক্তকরণ আটকে দিয়েছে। টাইপ করতে পারেন।",noMicrophone:"মাইক্রোফোন নেই। সংযোগ করুন অথবা টাইপ করুন।",noSpeech:"কোনও কথা শনাক্ত হয়নি। আবার চেষ্টা করুন অথবা টাইপ করুন।",
            speechNetwork:"ভয়েস শনাক্তকরণে সংযোগ করা যায়নি। সংযোগ পরীক্ষা করুন অথবা টাইপ করুন।",voiceStopped:"ভয়েস ইনপুট থেমেছে। আবার চেষ্টা করুন অথবা টাইপ করুন।",
            unsupportedPlayback:"এই ব্রাউজারে কথার প্লেব্যাক নেই। উপরের উত্তর পড়ুন।",reading:"উত্তরটি জোরে পড়া হচ্ছে…",speechPlaybackError:"কথার প্লেব্যাক ব্যর্থ হয়েছে। উপরের উত্তর পড়ুন।",
            voiceEnded:"সম্পূর্ণ বাক্য ছাড়াই ভয়েস ইনপুট শেষ হয়েছে। আবার চেষ্টা করুন অথবা টাইপ করুন।",microphoneRequest:"মাইক্রোফোনের অনুমতি চাওয়া হচ্ছে…",waitAssistant:"সহকারী শেষ করা পর্যন্ত অপেক্ষা করুন।",
            viewHotels:"এই হোটেলগুলি দেখুন",assistantMatches:"সহকারীর হোটেল প্রস্তাব",matchCount:"{city}-তে {count}টি নমুনা হোটেল পাওয়া গেছে।",allPrices:"সব দাম",rating:"রেটিং",matching:"মিল",
            requestFailed:"অনুরোধ সম্পূর্ণ করা যায়নি।",serverUnavailable:"হোটেল সার্ভারে সংযোগ করা যায়নি।",chatUnavailable:"সহকারী হোটেল পরিষেবায় সংযোগ করতে পারেনি।",
            savedFailed:"পছন্দের হোটেল সংরক্ষণ করা যায়নি। ব্রাউজারের স্টোরেজ পরীক্ষা করুন।",speechCouldNotStart:"ভয়েস ইনপুট শুরু করা যায়নি।",speechCouldNotPlay:"কথার প্লেব্যাক শুরু করা যায়নি।",
            categoryBudget:"বাজেট থাকার জায়গা",categoryAffordable:"সাশ্রয়ী থাকার জায়গা",categoryMid:"মাঝারি মানের থাকার জায়গা",categoryPremium:"প্রিমিয়াম থাকার জায়গা",categoryLuxury:"বিলাসবহুল থাকার জায়গা",
            findingStays:"আপনার ভ্রমণের উপযুক্ত থাকার জায়গা খোঁজা হচ্ছে…",nearbyResultsTitle:"{city}-এর আশেপাশের থাকার জায়গা",nearbyResultsEyebrow:"গন্তব্যের আরও কাছে",
            nearbyLoading:"বাজেটের সীমা ছাড়া {city}-এর কাছাকাছি হোটেল দেখা হচ্ছে…",savedResultsTitle:"আপনার সংরক্ষিত থাকার জায়গা",savedResultsEyebrow:"পরে দেখার জন্য রাখা",
            loadingSaved:"সংরক্ষিত থাকার জায়গা আনা হচ্ছে…",toDate:"থেকে",viewImage:"{name}-এর দৃশ্য",womenStaff:"মহিলা কর্মী আছেন",secureLocks:"নিরাপদ কক্ষের তালা",transportDesk:"যাচাইকৃত পরিবহন ডেস্ক",
            fromComparison:"তুলনা থেকে",speechLanguageFallback:"এই ভাষার জন্য কোনও ভয়েস ইনস্টল করা নেই। ব্রাউজারের ডিফল্ট ভয়েস ব্যবহার হতে পারে।",voiceFailed:"ভয়েস ইনপুট ব্যর্থ হয়েছে",
            voiceAlreadyActive:"ভয়েস ইনপুট ইতিমধ্যেই চলছে। শেষ হওয়া পর্যন্ত অপেক্ষা করুন অথবা টাইপ করুন।",stopVoiceInput:"ভয়েস ইনপুট থামান",finishingVoice:"ভয়েস রেকর্ডিং শেষ হচ্ছে…",
            assistantRuleBased:"নিয়মভিত্তিক ডেমো",mainNavigation:"প্রধান নেভিগেশন",heroImage:"হোটেল লবির দৃশ্য",askAssistant:"Staywise-কে জিজ্ঞাসা করুন",
            voiceStopTitle:"ভয়েস ইনপুট থামান",guestsUnit:"অতিথি",roomsUnit:"ঘর",errorLabel:"ত্রুটি",noHotelsMessage:"কোনও হোটেল পাওয়া যায়নি।",requestError:"অনুরোধ সম্পূর্ণ করা যায়নি।"
        },
        gu: {
            pageDescription:"તમારા શહેર, બજેટ અને મુસાફરીની પસંદગી મુજબનું રોકાણ શોધો.",safetyDisclaimer:"આ પ્રોજેક્ટની હોટેલ સુરક્ષા માહિતી નમૂના પ્રદર્શન ડેટા છે; સ્વતંત્ર રીતે ચકાસેલી નથી. વિગતો હોટેલ સાથે ખાતરી કરો. સૂચિબદ્ધ સુવિધાઓ વ્યક્તિગત સુરક્ષાની ખાતરી આપતી નથી.",
            indiaContacts:"ભારત · સામાન્ય સંપર્ક",emergencyDisclaimer:"કટોકટીના નંબરો અને સેવાઓ બદલાઈ શકે છે. હાલના સ્થાનિક સંપર્કોની ખાતરી કરો; આ કટોકટી સેવા નથી.",morePersonal:"તમારી પસંદગીની વધુ નજીક",
            recommendationNote:"મેચ સ્કોર સરળ નિયમોથી ગણાય છે; આ તાલીમ પામેલું મશીન-લર્નિંગ મોડેલ નથી.",closeDetails:"હોટેલની વિગતો બંધ કરો",oneStep:"એક પગલું નજીક",
            requestBooking:"પ્રી-બુકિંગ વિનંતી",optional:"વૈકલ્પિક",cancellationPolicy:"રદ કરવાની નીતિ",selectedSafety:"સુરક્ષા સરખામણી માટે પસંદ કરેલ",
            saveHotel:"હોટેલ સાચવો",removeSavedHotel:"સાચવેલી હોટેલ દૂર કરો",yourMatch:"તમારા માટે મેળ",perNightSample:"દર રાત્રિ · નમૂના કિંમત",
            saveHint:"હોટેલ કાર્ડ પરના હૃદયને સ્પર્શો; તે અહીં દેખાશે.",noMatchHint:"વધુ બજેટ, ઓછી સુવિધાઓ અથવા બીજું શહેર અજમાવો.",stay:"રોકાણ",
            safetyInfo:"સુરક્ષા માહિતી",listed:"નમૂના ડેટામાં સૂચિબદ્ધ",notListed:"નમૂના ડેટામાં સૂચિબદ્ધ નથી",contactNotVerified:"નમૂના સંપર્ક (ચકાસાયેલ નથી):",
            samplePrice:"નમૂના કિંમત:",requestPreBooking:"પ્રી-બુકિંગની વિનંતી કરો",loadingDetails:"હોટેલની વિગતો લોડ થઈ રહી છે…",loadingBookings:"તમારું નમૂના બુકિંગ લોડ થઈ રહ્યું છે…",
            checkingCancellation:"નમૂના રદ નીતિ તપાસી રહી છે…",applicableCharge:"લાગુ નમૂના રદ ફી:",bookingCancelled:"નમૂના બુકિંગ {id} રદ થયું.",
            chatTry:"“ગોવામાં 10000થી ઓછામાં સ્વિમિંગ પૂલ સાથે” પૂછો",chatAria:"હોટેલ સહાયકને સંદેશ",voiceAria:"વૉઇસ ઇનપુટ શરૂ કરો",
            assistantName:"Staywise સહાયક",assistantNote:"નિયમ આધારિત ડેમો · તાલીમ પામેલું AI નથી",assistantWelcome:"નમસ્તે! શહેર, બજેટ અથવા સુવિધાઓ પ્રમાણે હોટેલ શોધો. બુકિંગ, રદ અથવા સુરક્ષા વિશે પણ પૂછો. હું સરળ નિયમો વાપરું છું.",
            voiceCaptured:"વૉઇસ નોંધાયો. તપાસો અથવા મોકલો.",voiceUnavailable:"વૉઇસ ઇનપુટ ઉપલબ્ધ નથી; સંદેશ લખો",useVoiceInput:"વૉઇસ ઇનપુટ વાપરો",
            unsupportedVoiceLanguage:"તમારા બ્રાઉઝરમાં આ ભાષા માટે વૉઇસ ઓળખ સપોર્ટેડ નથી. તમે સંદેશ લખી શકો છો.",micDenied:"માઇક્રોફોનની મંજૂરી નકારી. મંજૂરી આપો અથવા લખો.",
            speechBlocked:"આ બ્રાઉઝરે વૉઇસ ઓળખ અટકાવી છે. તમે લખી શકો છો.",noMicrophone:"માઇક્રોફોન ઉપલબ્ધ નથી. જોડો અથવા લખો.",noSpeech:"વાણી મળી નથી. ફરી પ્રયાસ કરો અથવા લખો.",
            speechNetwork:"વૉઇસ ઓળખ સાથે જોડાઈ શકાયું નથી. કનેક્શન તપાસો અથવા લખો.",voiceStopped:"વૉઇસ ઇનપુટ બંધ થયું. ફરી પ્રયાસ કરો અથવા લખો.",
            unsupportedPlayback:"આ બ્રાઉઝરમાં વાણી પ્લેબૅક ઉપલબ્ધ નથી. ઉપરનો જવાબ વાંચો.",reading:"જવાબ મોટેથી વાંચી રહ્યો છે…",speechPlaybackError:"વાણી પ્લેબૅક નિષ્ફળ. ઉપરનો જવાબ વાંચો.",
            voiceEnded:"પૂર્ણ વાક્ય વિના વૉઇસ ઇનપુટ પૂરું થયું. ફરી પ્રયાસ કરો અથવા લખો.",microphoneRequest:"માઇક્રોફોનની મંજૂરી માગી રહ્યા છીએ…",waitAssistant:"સહાયક પૂર્ણ કરે ત્યાં સુધી રાહ જુઓ.",
            viewHotels:"આ હોટેલો જુઓ",assistantMatches:"સહાયકની હોટેલ ભલામણો",matchCount:"{city}માં {count} નમૂના હોટેલો મળી.",allPrices:"બધી કિંમતો",rating:"રેટિંગ",matching:"મેળ",
            requestFailed:"વિનંતી પૂર્ણ થઈ શકી નથી.",serverUnavailable:"હોટેલ સર્વર સાથે જોડાઈ શકાયું નથી.",chatUnavailable:"સહાયક હોટેલ સેવા સાથે જોડાઈ શક્યો નથી.",
            savedFailed:"પસંદગી સાચવી શકાઈ નથી. બ્રાઉઝર સ્ટોરેજ તપાસો.",speechCouldNotStart:"વૉઇસ ઇનપુટ શરૂ થઈ શક્યું નથી.",speechCouldNotPlay:"વાણી પ્લેબૅક શરૂ થઈ શક્યું નથી.",
            categoryBudget:"બજેટ રોકાણ",categoryAffordable:"કિફાયતી રોકાણ",categoryMid:"મધ્યમ શ્રેણીનું રોકાણ",categoryPremium:"પ્રીમિયમ રોકાણ",categoryLuxury:"લક્ઝરી રોકાણ",
            findingStays:"તમારી મુસાફરીને યોગ્ય રોકાણ શોધી રહ્યા છીએ…",nearbyResultsTitle:"{city}ની આસપાસનું રોકાણ",nearbyResultsEyebrow:"ગંતવ્યની વધુ નજીક",
            nearbyLoading:"બજેટ મર્યાદા વિના {city}ની નજીકની હોટેલો શોધી રહ્યા છીએ…",savedResultsTitle:"તમારું સાચવેલું રોકાણ",savedResultsEyebrow:"પછી માટે સાચવેલું",
            loadingSaved:"સાચવેલું રોકાણ મેળવી રહ્યા છીએ…",toDate:"થી",viewImage:"{name}નું દૃશ્ય",womenStaff:"મહિલા કર્મચારીઓ ઉપલબ્ધ",secureLocks:"સુરક્ષિત રૂમના તાળા",transportDesk:"ચકાસાયેલ પરિવહન ડેસ્ક",
            fromComparison:"સરખામણીમાંથી",speechLanguageFallback:"આ ભાષા માટે વૉઇસ ઇન્સ્ટોલ નથી. બ્રાઉઝરનો ડિફૉલ્ટ વૉઇસ વપરાઈ શકે છે.",voiceFailed:"વૉઇસ ઇનપુટ નિષ્ફળ",
            voiceAlreadyActive:"વૉઇસ ઇનપુટ પહેલેથી સક્રિય છે. પૂર્ણ થાય ત્યાં સુધી રાહ જુઓ અથવા લખો.",stopVoiceInput:"વૉઇસ ઇનપુટ બંધ કરો",finishingVoice:"વૉઇસ રેકોર્ડિંગ પૂરું થઈ રહ્યું છે…",
            assistantRuleBased:"નિયમ આધારિત ડેમો",mainNavigation:"મુખ્ય નેવિગેશન",heroImage:"હોટેલ લૉબીનું દૃશ્ય",askAssistant:"Staywiseને પૂછો",
            voiceStopTitle:"વૉઇસ ઇનપુટ બંધ કરો",guestsUnit:"મહેમાનો",roomsUnit:"રૂમ",errorLabel:"ભૂલ",noHotelsMessage:"કોઈ હોટેલ મળી નથી.",requestError:"વિનંતી પૂર્ણ થઈ શકી નથી."
        },
        pa: {
            pageDescription:"ਆਪਣੇ ਸ਼ਹਿਰ, ਬਜਟ ਅਤੇ ਯਾਤਰਾ ਦੀਆਂ ਪਸੰਦਾਂ ਮੁਤਾਬਕ ਠਹਿਰਨ ਦੀ ਥਾਂ ਲੱਭੋ।",safetyDisclaimer:"ਇਸ ਪ੍ਰੋਜੈਕਟ ਦੀ ਹੋਟਲ ਸੁਰੱਖਿਆ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਡੈਮੋ ਡੇਟਾ ਹੈ; ਸੁਤੰਤਰ ਤੌਰ 'ਤੇ ਤਸਦੀਕ ਨਹੀਂ ਕੀਤੀ ਗਈ। ਵੇਰਵੇ ਹੋਟਲ ਤੋਂ ਪੱਕੇ ਕਰੋ। ਸੂਚੀਬੱਧ ਸਹੂਲਤਾਂ ਨਿੱਜੀ ਸੁਰੱਖਿਆ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਦਿੰਦੀਆਂ।",
            indiaContacts:"ਭਾਰਤ · ਆਮ ਸੰਪਰਕ",emergencyDisclaimer:"ਐਮਰਜੈਂਸੀ ਨੰਬਰ ਅਤੇ ਸੇਵਾਵਾਂ ਬਦਲ ਸਕਦੀਆਂ ਹਨ। ਮੌਜੂਦਾ ਸਥਾਨਕ ਸੰਪਰਕ ਪੱਕੇ ਕਰੋ; ਇਹ ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਨਹੀਂ ਹੈ।",morePersonal:"ਤੁਹਾਡੀਆਂ ਪਸੰਦਾਂ ਦੇ ਹੋਰ ਨੇੜੇ",
            recommendationNote:"ਮੈਚ ਸਕੋਰ ਸਧਾਰਨ ਨਿਯਮਾਂ ਨਾਲ ਬਣਦੇ ਹਨ; ਇਹ ਸਿਖਲਾਈ ਪ੍ਰਾਪਤ ਮਸ਼ੀਨ-ਲਰਨਿੰਗ ਮਾਡਲ ਨਹੀਂ ਹੈ।",closeDetails:"ਹੋਟਲ ਦੇ ਵੇਰਵੇ ਬੰਦ ਕਰੋ",oneStep:"ਇੱਕ ਕਦਮ ਹੋਰ",
            requestBooking:"ਪ੍ਰੀ-ਬੁਕਿੰਗ ਦੀ ਬੇਨਤੀ",optional:"ਵਿਕਲਪਿਕ",cancellationPolicy:"ਰੱਦ ਕਰਨ ਦੀ ਨੀਤੀ",selectedSafety:"ਸੁਰੱਖਿਆ ਤੁਲਨਾ ਲਈ ਚੁਣਿਆ",
            saveHotel:"ਹੋਟਲ ਸੰਭਾਲੋ",removeSavedHotel:"ਸੰਭਾਲਿਆ ਹੋਟਲ ਹਟਾਓ",yourMatch:"ਤੁਹਾਡੇ ਲਈ ਮੇਲ",perNightSample:"ਪ੍ਰਤੀ ਰਾਤ · ਨਮੂਨਾ ਕੀਮਤ",
            saveHint:"ਹੋਟਲ ਕਾਰਡ ਉੱਤੇ ਦਿਲ ਦੇ ਨਿਸ਼ਾਨ ਨੂੰ ਦਬਾਓ; ਇਹ ਇੱਥੇ ਮਿਲੇਗਾ।",noMatchHint:"ਵੱਧ ਬਜਟ, ਘੱਟ ਸਹੂਲਤਾਂ ਜਾਂ ਹੋਰ ਸ਼ਹਿਰ ਅਜ਼ਮਾਓ।",stay:"ਠਹਿਰਾਉ",
            safetyInfo:"ਸੁਰੱਖਿਆ ਜਾਣਕਾਰੀ",listed:"ਡੈਮੋ ਡੇਟਾ ਵਿੱਚ ਦਰਜ",notListed:"ਡੈਮੋ ਡੇਟਾ ਵਿੱਚ ਦਰਜ ਨਹੀਂ",contactNotVerified:"ਡੈਮੋ ਸੰਪਰਕ (ਤਸਦੀਕਸ਼ੁਦਾ ਨਹੀਂ):",
            samplePrice:"ਨਮੂਨਾ ਕੀਮਤ:",requestPreBooking:"ਪ੍ਰੀ-ਬੁਕਿੰਗ ਦੀ ਬੇਨਤੀ ਕਰੋ",loadingDetails:"ਹੋਟਲ ਦੇ ਵੇਰਵੇ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…",loadingBookings:"ਤੁਹਾਡੀਆਂ ਡੈਮੋ ਬੁਕਿੰਗਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ…",
            checkingCancellation:"ਡੈਮੋ ਰੱਦ ਨੀਤੀ ਜਾਂਚੀ ਜਾ ਰਹੀ ਹੈ…",applicableCharge:"ਲਾਗੂ ਡੈਮੋ ਰੱਦ ਫੀਸ:",bookingCancelled:"ਡੈਮੋ ਬੁਕਿੰਗ {id} ਰੱਦ ਹੋ ਗਈ।",
            chatTry:"“ਗੋਆ ਵਿੱਚ 10000 ਤੋਂ ਘੱਟ, ਸਵਿਮਿੰਗ ਪੂਲ ਨਾਲ” ਪੁੱਛੋ",chatAria:"ਹੋਟਲ ਸਹਾਇਕ ਨੂੰ ਸੁਨੇਹਾ",voiceAria:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਸ਼ੁਰੂ ਕਰੋ",
            assistantName:"Staywise ਸਹਾਇਕ",assistantNote:"ਨਿਯਮ-ਆਧਾਰਿਤ ਡੈਮੋ · ਸਿਖਲਾਈ ਪ੍ਰਾਪਤ AI ਨਹੀਂ",assistantWelcome:"ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਸ਼ਹਿਰ, ਬਜਟ ਜਾਂ ਸਹੂਲਤਾਂ ਨਾਲ ਹੋਟਲ ਲੱਭੋ। ਬੁਕਿੰਗ, ਰੱਦ ਕਰਨ ਜਾਂ ਸੁਰੱਖਿਆ ਬਾਰੇ ਵੀ ਪੁੱਛੋ। ਮੈਂ ਸਧਾਰਨ ਨਿਯਮ ਵਰਤਦਾ ਹਾਂ।",
            voiceCaptured:"ਆਵਾਜ਼ ਦਰਜ ਹੋ ਗਈ। ਜਾਂਚੋ ਜਾਂ ਭੇਜੋ।",voiceUnavailable:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਉਪਲਬਧ ਨਹੀਂ; ਸੁਨੇਹਾ ਲਿਖੋ",useVoiceInput:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਵਰਤੋ",
            unsupportedVoiceLanguage:"ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਇਸ ਭਾਸ਼ਾ ਲਈ ਆਵਾਜ਼ ਪਛਾਣ ਸਮਰਥਿਤ ਨਹੀਂ। ਸੁਨੇਹਾ ਲਿਖ ਸਕਦੇ ਹੋ।",micDenied:"ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਇਜਾਜ਼ਤ ਦਿਓ ਜਾਂ ਲਿਖੋ।",
            speechBlocked:"ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਨੇ ਆਵਾਜ਼ ਪਛਾਣ ਰੋਕੀ ਹੋਈ ਹੈ। ਤੁਸੀਂ ਲਿਖ ਸਕਦੇ ਹੋ।",noMicrophone:"ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਉਪਲਬਧ ਨਹੀਂ। ਜੋੜੋ ਜਾਂ ਲਿਖੋ।",noSpeech:"ਕੋਈ ਬੋਲੀ ਨਹੀਂ ਮਿਲੀ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਲਿਖੋ।",
            speechNetwork:"ਆਵਾਜ਼ ਪਛਾਣ ਨਾਲ ਜੁੜ ਨਹੀਂ ਸਕਿਆ। ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ ਜਾਂ ਲਿਖੋ।",voiceStopped:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਰੁਕ ਗਿਆ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਲਿਖੋ।",
            unsupportedPlayback:"ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਬੋਲ ਕੇ ਸੁਣਾਉਣਾ ਉਪਲਬਧ ਨਹੀਂ। ਉੱਪਰਲਾ ਜਵਾਬ ਪੜ੍ਹੋ।",reading:"ਜਵਾਬ ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਪੜ੍ਹ ਰਿਹਾ ਹੈ…",speechPlaybackError:"ਬੋਲ ਕੇ ਸੁਣਾਉਣਾ ਅਸਫਲ ਹੋਇਆ। ਉੱਪਰਲਾ ਜਵਾਬ ਪੜ੍ਹੋ।",
            voiceEnded:"ਪੂਰਾ ਵਾਕ ਮਿਲਣ ਤੋਂ ਬਿਨਾਂ ਆਵਾਜ਼ ਇਨਪੁੱਟ ਮੁੱਕ ਗਿਆ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਲਿਖੋ।",microphoneRequest:"ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਦੀ ਇਜਾਜ਼ਤ ਮੰਗੀ ਜਾ ਰਹੀ ਹੈ…",waitAssistant:"ਸਹਾਇਕ ਦੇ ਪੂਰਾ ਕਰਨ ਤੱਕ ਉਡੀਕ ਕਰੋ।",
            viewHotels:"ਇਹ ਹੋਟਲ ਵੇਖੋ",assistantMatches:"ਸਹਾਇਕ ਦੀਆਂ ਹੋਟਲ ਸਿਫ਼ਾਰਸ਼ਾਂ",matchCount:"{city} ਵਿੱਚ {count} ਡੈਮੋ ਹੋਟਲ ਮਿਲੇ।",allPrices:"ਸਾਰੀਆਂ ਕੀਮਤਾਂ",rating:"ਰੇਟਿੰਗ",matching:"ਮੇਲ",
            requestFailed:"ਬੇਨਤੀ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ।",serverUnavailable:"ਹੋਟਲ ਸਰਵਰ ਨਾਲ ਜੁੜ ਨਹੀਂ ਸਕਿਆ।",chatUnavailable:"ਸਹਾਇਕ ਹੋਟਲ ਸੇਵਾ ਨਾਲ ਜੁੜ ਨਹੀਂ ਸਕਿਆ।",
            savedFailed:"ਮਨਪਸੰਦ ਸੰਭਾਲੇ ਨਹੀਂ ਜਾ ਸਕੇ। ਬ੍ਰਾਊਜ਼ਰ ਸਟੋਰੇਜ ਜਾਂਚੋ।",speechCouldNotStart:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ।",speechCouldNotPlay:"ਬੋਲ ਕੇ ਸੁਣਾਉਣਾ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ।",
            categoryBudget:"ਬਜਟ ਠਹਿਰਾਉ",categoryAffordable:"ਕਿਫ਼ਾਇਤੀ ਠਹਿਰਾਉ",categoryMid:"ਦਰਮਿਆਨੇ ਦਰਜੇ ਦਾ ਠਹਿਰਾਉ",categoryPremium:"ਪ੍ਰੀਮੀਅਮ ਠਹਿਰਾਉ",categoryLuxury:"ਸ਼ਾਨਦਾਰ ਠਹਿਰਾਉ",
            findingStays:"ਤੁਹਾਡੀ ਯਾਤਰਾ ਲਈ ਢੁੱਕਵਾਂ ਠਹਿਰਾਉ ਲੱਭ ਰਿਹਾ ਹੈ…",nearbyResultsTitle:"{city} ਦੇ ਨੇੜੇ ਠਹਿਰਾਉ",nearbyResultsEyebrow:"ਮੰਜ਼ਿਲ ਦੇ ਹੋਰ ਨੇੜੇ",
            nearbyLoading:"ਬਜਟ ਦੀ ਹੱਦ ਤੋਂ ਬਿਨਾਂ {city} ਨੇੜੇ ਹੋਟਲ ਵੇਖ ਰਿਹਾ ਹੈ…",savedResultsTitle:"ਤੁਹਾਡੇ ਸੰਭਾਲੇ ਠਹਿਰਾਉ",savedResultsEyebrow:"ਬਾਅਦ ਲਈ ਸੰਭਾਲੇ",
            loadingSaved:"ਸੰਭਾਲੇ ਠਹਿਰਾਉ ਲਿਆ ਰਿਹਾ ਹੈ…",toDate:"ਤੱਕ",viewImage:"{name} ਦਾ ਦ੍ਰਿਸ਼",womenStaff:"ਮਹਿਲਾ ਕਰਮਚਾਰੀ ਉਪਲਬਧ",secureLocks:"ਸੁਰੱਖਿਅਤ ਕਮਰੇ ਦੇ ਤਾਲੇ",transportDesk:"ਤਸਦੀਕਸ਼ੁਦਾ ਆਵਾਜਾਈ ਡੈਸਕ",
            fromComparison:"ਤੁਲਨਾ ਤੋਂ",speechLanguageFallback:"ਇਸ ਭਾਸ਼ਾ ਲਈ ਕੋਈ ਆਵਾਜ਼ ਸਥਾਪਤ ਨਹੀਂ। ਬ੍ਰਾਊਜ਼ਰ ਦੀ ਮੂਲ ਆਵਾਜ਼ ਵਰਤੀ ਜਾ ਸਕਦੀ ਹੈ।",voiceFailed:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਅਸਫਲ",
            voiceAlreadyActive:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਪਹਿਲਾਂ ਹੀ ਚੱਲ ਰਿਹਾ ਹੈ। ਮੁੱਕਣ ਤੱਕ ਉਡੀਕ ਕਰੋ ਜਾਂ ਲਿਖੋ।",stopVoiceInput:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਰੋਕੋ",finishingVoice:"ਆਵਾਜ਼ ਰਿਕਾਰਡਿੰਗ ਮੁੱਕ ਰਹੀ ਹੈ…",
            assistantRuleBased:"ਨਿਯਮ-ਆਧਾਰਿਤ ਡੈਮੋ",mainNavigation:"ਮੁੱਖ ਨੈਵੀਗੇਸ਼ਨ",heroImage:"ਹੋਟਲ ਲੌਬੀ ਦਾ ਦ੍ਰਿਸ਼",askAssistant:"Staywise ਨੂੰ ਪੁੱਛੋ",
            voiceStopTitle:"ਆਵਾਜ਼ ਇਨਪੁੱਟ ਰੋਕੋ",guestsUnit:"ਮਹਿਮਾਨ",roomsUnit:"ਕਮਰੇ",errorLabel:"ਗਲਤੀ",noHotelsMessage:"ਕੋਈ ਹੋਟਲ ਨਹੀਂ ਮਿਲਿਆ।",requestError:"ਬੇਨਤੀ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ।"
        }
    };
    for (const [language, entries] of Object.entries(coverageText)) {
        Object.assign(translations[language], entries);
    }
    const pageTitles = {
        en: "Staywise — Find your kind of stay",
        kn: "Staywise — ನಿಮಗೆ ತಕ್ಕ ವಸತಿಯನ್ನು ಹುಡುಕಿ",
        hi: "Staywise — अपने लिए ठहरने की जगह खोजें",
        te: "Staywise — మీకు సరిపోయే బసను కనుగొనండి",
        ta: "Staywise — உங்களுக்கான தங்குமிடத்தைக் கண்டறியுங்கள்",
        ml: "Staywise — നിങ്ങൾക്ക് അനുയോജ്യമായ താമസം കണ്ടെത്തൂ",
        mr: "Staywise — तुमच्यासाठी योग्य जागा शोधा",
        bn: "Staywise — আপনার উপযুক্ত থাকার জায়গা খুঁজুন",
        gu: "Staywise — તમારા માટે યોગ્ય રોકાણ શોધો",
        pa: "Staywise — ਆਪਣੇ ਲਈ ਢੁੱਕਵੀਂ ਥਾਂ ਲੱਭੋ"
    };
    for (const [language, title] of Object.entries(pageTitles)) {
        translations[language].pageTitle = title;
    }
    const sampleDescriptions = {
        en: "Illustrative demonstration listing near {location} in {city}. Hotel details and facilities are sample data.",
        kn: "{city}ಯ {location} ಸಮೀಪದ ಮಾದರಿ ಪ್ರದರ್ಶನ ವಸತಿ. ಹೋಟೆಲ್ ವಿವರಗಳು ಮತ್ತು ಸೌಲಭ್ಯಗಳು ಮಾದರಿ ಡೇಟಾ.",
        hi: "{city} में {location} के पास का उदाहरण डेमो ठहराव। होटल के विवरण और सुविधाएँ नमूना डेटा हैं।",
        te: "{city}లోని {location} సమీపంలో నమూనా ప్రదర్శన వసతి. హోటల్ వివరాలు, సౌకర్యాలు నమూనా డేటా.",
        ta: "{city}-இல் {location} அருகிலுள்ள மாதிரி விளக்கத் தங்குமிடம். ஹோட்டல் விவரங்களும் வசதிகளும் மாதிரித் தரவுகள்.",
        ml: "{city}-യിലെ {location}-ന് സമീപമുള്ള മാതൃകാ പ്രദർശന താമസം. ഹോട്ടൽ വിവരങ്ങളും സൗകര്യങ്ങളും മാതൃകാ ഡാറ്റയാണ്.",
        mr: "{city} मधील {location} जवळचे नमुना प्रात्यक्षिक निवास. हॉटेलचे तपशील आणि सुविधा नमुना माहिती आहे.",
        bn: "{city}-এর {location}-এর কাছে নমুনা প্রদর্শনী থাকার জায়গা। হোটেলের বিবরণ ও সুবিধা নমুনা ডেটা।",
        gu: "{city}ના {location} નજીકનું નમૂના પ્રદર્શન રોકાણ. હોટેલની વિગતો અને સુવિધાઓ નમૂના ડેટા છે.",
        pa: "{city} ਵਿੱਚ {location} ਨੇੜੇ ਨਮੂਨਾ ਡੈਮੋ ਠਹਿਰਾਉ। ਹੋਟਲ ਦੇ ਵੇਰਵੇ ਅਤੇ ਸਹੂਲਤਾਂ ਨਮੂਨਾ ਡੇਟਾ ਹਨ।"
    };
    for (const [language, description] of Object.entries(sampleDescriptions)) {
        translations[language].sampleDescription = description;
    }

    const queryTerms = {
        kn: [["ಬೆಂಗಳೂರು", "Bengaluru"], ["ಮೈಸೂರು", "Mysuru"], ["ರೂಪಾಯಿಗಿಂತ ಕಡಿಮೆ", " under "], ["ಕಡಿಮೆ ಬೆಲೆಯ", " under "], ["ಹೋಟೆಲ್‌ಗಳನ್ನು", " hotels "], ["ಹೋಟೆಲ್", " hotels "], ["ತೋರಿಸಿ", " show hotels "], ["ಈಜುಕೊಳ", " pool "], ["ವೈ-ಫೈ", " wifi "], ["ಉಚಿತ ಉಪಾಹಾರ", " breakfast "], ["ಪಾರ್ಕಿಂಗ್", " parking "], ["ಐಷಾರಾಮಿ", " luxury "], ["ಬಜೆಟ್", " budget "]],
        hi: [["बेंगलुरु", "Bengaluru"], ["बेंगलूरु", "Bengaluru"], ["मैसूर", "Mysuru"], ["रुपये से कम", " under "], ["रुपए से कम", " under "], ["से कम", " under "], ["होटलों", " hotels "], ["होटल", " hotels "], ["दिखाओ", " show hotels "], ["दिखाइए", " show hotels "], ["स्विमिंग पूल", " pool "], ["वाई-फाई", " wifi "], ["मुफ़्त नाश्ता", " breakfast "], ["पार्किंग", " parking "], ["लग्जरी", " luxury "], ["बजट", " budget "]],
        te: [["బెంగళూరు", "Bengaluru"], ["మైసూరు", "Mysuru"], ["రూపాయల కంటే తక్కువ", " under "], ["కంటే తక్కువ", " under "], ["హోటళ్లను", " hotels "], ["హోటల్", " hotels "], ["చూపించండి", " show hotels "], ["ఈత కొలను", " pool "], ["వై-ఫై", " wifi "], ["ఉచిత అల్పాహారం", " breakfast "], ["పార్కింగ్", " parking "], ["లగ్జరీ", " luxury "], ["బడ్జెట్", " budget "]],
        ta: [["பெங்களூரு", "Bengaluru"], ["மைசூரு", "Mysuru"], ["ரூபாய்க்கும் குறைவான", " under "], ["ரூபாய்க்கு குறைவான", " under "], ["குறைவான", " under "], ["ஹோட்டல்களை", " hotels "], ["ஹோட்டல்", " hotels "], ["காட்டுங்கள்", " show hotels "], ["நீச்சல் குளம்", " pool "], ["வைஃபை", " wifi "], ["இலவச காலை உணவு", " breakfast "], ["வாகன நிறுத்தம்", " parking "], ["ஆடம்பர", " luxury "], ["பட்ஜெட்", " budget "]],
        ml: [["ബെംഗളൂരു", "Bengaluru"], ["മൈസൂരു", "Mysuru"], ["രൂപയിൽ താഴെ", " under "], ["താഴെ", " under "], ["ഹോട്ടലുകൾ", " hotels "], ["ഹോട്ടൽ", " hotels "], ["കാണിക്കുക", " show hotels "], ["നീന്തൽക്കുളം", " pool "], ["വൈ-ഫൈ", " wifi "], ["സൗജന്യ പ്രഭാതഭക്ഷണം", " breakfast "], ["പാർക്കിംഗ്", " parking "], ["ആഡംബര", " luxury "], ["ബജറ്റ്", " budget "]],
        mr: [["बेंगळुरू", "Bengaluru"], ["म्हैसूर", "Mysuru"], ["रुपयांपेक्षा कमी", " under "], ["पेक्षा कमी", " under "], ["हॉटेल्स", " hotels "], ["हॉटेल", " hotels "], ["दाखवा", " show hotels "], ["जलतरण तलाव", " pool "], ["वाय-फाय", " wifi "], ["मोफत नाश्ता", " breakfast "], ["पार्किंग", " parking "], ["लक्झरी", " luxury "], ["बजेट", " budget "]],
        bn: [["বেঙ্গালুরু", "Bengaluru"], ["মহীশূর", "Mysuru"], ["টাকার কম", " under "], ["রুপির কম", " under "], ["হোটেলগুলি", " hotels "], ["হোটেল", " hotels "], ["দেখান", " show hotels "], ["সুইমিং পুল", " pool "], ["ওয়াই-ফাই", " wifi "], ["বিনামূল্যে প্রাতরাশ", " breakfast "], ["পার্কিং", " parking "], ["বিলাসবহুল", " luxury "], ["বাজেট", " budget "]],
        gu: [["બેંગલુરુ", "Bengaluru"], ["મૈસૂર", "Mysuru"], ["રૂપિયાથી ઓછા", " under "], ["કરતાં ઓછા", " under "], ["હોટેલો", " hotels "], ["હોટલ", " hotels "], ["બતાવો", " show hotels "], ["સ્વિમિંગ પૂલ", " pool "], ["વાઇ-ફાઇ", " wifi "], ["મફત નાસ્તો", " breakfast "], ["પાર્કિંગ", " parking "], ["લક્ઝરી", " luxury "], ["બજેટ", " budget "]],
        pa: [["ਬੈਂਗਲੁਰੂ", "Bengaluru"], ["ਮੈਸੂਰ", "Mysuru"], ["ਰੁਪਏ ਤੋਂ ਘੱਟ", " under "], ["ਤੋਂ ਘੱਟ", " under "], ["ਹੋਟਲਾਂ", " hotels "], ["ਹੋਟਲ", " hotels "], ["ਦਿਖਾਓ", " show hotels "], ["ਤੈਰਨ ਦਾ ਪੂਲ", " pool "], ["ਵਾਈ-ਫਾਈ", " wifi "], ["ਮੁਫ਼ਤ ਨਾਸ਼ਤਾ", " breakfast "], ["ਪਾਰਕਿੰਗ", " parking "], ["ਲਗਜ਼ਰੀ", " luxury "], ["ਬਜਟ", " budget "]]
    };

    const scriptDigits = {
        "०":"0","१":"1","२":"2","३":"3","४":"4","५":"5","६":"6","७":"7","८":"8","९":"9",
        "೦":"0","೧":"1","೨":"2","೩":"3","೪":"4","೫":"5","೬":"6","೭":"7","೮":"8","೯":"9",
        "౦":"0","౧":"1","౨":"2","౩":"3","౪":"4","౫":"5","౬":"6","౭":"7","౮":"8","౯":"9",
        "௦":"0","௧":"1","௨":"2","௩":"3","௪":"4","௫":"5","௬":"6","௭":"7","௮":"8","௯":"9",
        "൦":"0","൧":"1","൨":"2","൩":"3","൪":"4","൫":"5","൬":"6","൭":"7","൮":"8","൯":"9",
        "০":"0","১":"1","২":"2","৩":"3","৪":"4","৫":"5","৬":"6","৭":"7","৮":"8","৯":"9",
        "૦":"0","૧":"1","૨":"2","૩":"3","૪":"4","૫":"5","૬":"6","૭":"7","૮":"8","૯":"9",
        "੦":"0","੧":"1","੨":"2","੩":"3","੪":"4","੫":"5","੬":"6","੭":"7","੮":"8","੯":"9"
    };

    function normalizeQuery(value, language) {
        let query = String(value || "");
        query = query.replace(/[०-९೦-೯౦-౯௦-௯൦-൯০-৯૦-૯੦-੯]/g, (digit) => scriptDigits[digit] || digit);
        for (const [phrase, replacement] of queryTerms[language] || []) {
            query = query.split(phrase).join(replacement);
        }
        const amountBeforeCue = query.match(/(\d[\d,]*)\D{0,35}\bunder\b/i);
        if (amountBeforeCue) {
            query += ` under ${amountBeforeCue[1]}`;
        }
        return query;
    }

    function getStoredLanguage() {
        try {
            const value = localStorage.getItem("staywise-language");
            return languages[value] ? value : "en";
        } catch (error) {
            return "en";
        }
    }

    window.StaywiseLocales = {
        languages,
        translations,
        normalizeQuery,
        getStoredLanguage,
        text(language, key, values = {}) {
            const message = (translations[language] && translations[language][key])
                || english[key] || key;
            return message.replace(/\{(\w+)\}/g, (match, name) =>
                Object.prototype.hasOwnProperty.call(values, name) ? values[name] : match);
        }
    };
})();
