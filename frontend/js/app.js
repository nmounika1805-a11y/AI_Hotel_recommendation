const hotelGrid = document.querySelector("#hotel-grid");
const statusMessage = document.querySelector("#status-message");
const resultCount = document.querySelector("#result-count");
const resultsTitle = document.querySelector("#results-title");
const resultsEyebrow = document.querySelector("#results-eyebrow");
const searchForm = document.querySelector("#search-form");
const detailsDialog = document.querySelector("#details-dialog");
const bookingDialog = document.querySelector("#booking-dialog");
const savedCount = document.querySelector("#saved-count");
const bookingList = document.querySelector("#booking-list");
const sortOrder = document.querySelector("#sort-order");
const comparison = document.querySelector("#safety-comparison");
const locales = window.StaywiseLocales;
let activeLanguage = locales.getStoredLanguage();

let currentHotels = [];
let savedHotels = loadSavedHotels();
let savedOnly = false;
let requestNumber = 0;
let detailRequestNumber = 0;
let chatRequestPending = false;
let voiceRecognition;
let voiceRecognitionActive = false;
let bookingQuote;
let bookingConfirmation;
const comparedHotelIds = [];
const hotelCache = new Map();

function loadSavedHotels() {
    try {
        const saved = JSON.parse(localStorage.getItem("staywise-saved-hotels") || "[]");
        return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
    } catch (error) {
        console.warn("Saved hotels could not be read from this browser.", error);
        return [];
    }
}

function persistSavedHotels() {
    try {
        localStorage.setItem("staywise-saved-hotels", JSON.stringify(savedHotels));
    } catch (error) {
        console.error("Saved hotels could not be stored in this browser.", error);
        showStatus(t("savedFailed"), true);
    }
    savedCount.textContent = String(savedHotels.length);
}

function t(key, values = {}) {
    return locales.text(activeLanguage, key, values);
}

function applyLanguage(language, refreshDynamic = true) {
    activeLanguage = locales.languages[language] ? language : "en";
    document.documentElement.lang = locales.languages[activeLanguage].code;
    document.title = t("pageTitle");
    document.querySelector('meta[name="description"]').content = t("pageDescription");
    document.querySelector("#language-select").value = activeLanguage;
    try {
        localStorage.setItem("staywise-language", activeLanguage);
    } catch (error) {
        console.warn("Language preference could not be stored in this browser.", error);
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
        element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
        element.title = t(element.dataset.i18nTitle);
    });
    document.querySelectorAll("#booking-form select[name='guests'] option").forEach((option) => {
        const count = Number(option.value);
        option.textContent = `${new Intl.NumberFormat(locales.languages[activeLanguage].locale)
            .format(count)} ${t(count === 1 ? "guest" : "guests")}`;
    });
    document.querySelectorAll("#booking-form select[name='rooms'] option").forEach((option) => {
        const count = Number(option.value);
        option.textContent = `${new Intl.NumberFormat(locales.languages[activeLanguage].locale)
            .format(count)} ${t(count === 1 ? "room" : "rooms")}`;
    });

    if (voiceRecognition) {
        voiceRecognition.lang = locales.languages[activeLanguage].code;
    }
    if (refreshDynamic) {
        if (savedOnly) {
            setResultHeading(t("savedResultsTitle"), t("savedResultsEyebrow"));
        } else {
            setResultHeading(t("defaultResultsTitle"), t("defaultResultsEyebrow"));
        }
        renderHotels(currentHotels);
        renderSafetyComparison();
        loadBookings();
        if (detailsDialog.open && detailsDialog.dataset.hotelId) {
            openHotelDetails(detailsDialog.dataset.hotelId);
        }
        if (bookingDialog.open) {
            if (bookingConfirmation) {
                renderBookingConfirmation(bookingConfirmation);
            } else if (bookingQuote) {
                renderBookingQuote(bookingQuote);
            }
        }
        const messages = document.querySelector("#chat-messages");
        messages.replaceChildren(createElement("p", "chat-bubble assistant-bubble",
            t("assistantWelcome")));
    }
}

function localizeError(message) {
    const knownErrors = {
        "Enter valid check-in and check-out dates.": "invalidDateError",
        "Check-in must be a future date.": "pastDateError",
        "Check-out must be after check-in.": "checkoutError",
        "Enter a guest name between 2 and 80 characters.": "invalidNameError",
        "Enter a valid phone number with 7 to 15 digits.": "invalidPhoneError",
        "Enter a valid email address or leave it blank.": "invalidEmailError",
        "Guest count must be between 1 and 12.": "invalidGuestsError",
        "Room count must be between 1 and 5.": "invalidRoomsError",
        "The request could not be completed.": "requestFailed",
        "Could not connect to the hotel server.": "serverUnavailable"
    };
    return knownErrors[message] ? t(knownErrors[message]) : message || t("genericError");
}

function localizedFacility(facility) {
    const keys = {
        "Wi-Fi": "wifi",
        "Swimming pool": "pool",
        "Free breakfast": "breakfast",
        "Parking": "parking"
    };
    return keys[facility] ? t(keys[facility]) : facility;
}

function localizedHotelDescription(hotel) {
    const descriptionPrefix = "Illustrative demonstration listing near ";
    const descriptionSuffix = ". Hotel details and facilities are sample data.";
    if (hotel.description && hotel.description.startsWith(descriptionPrefix)
            && hotel.description.endsWith(descriptionSuffix)) {
        return t("sampleDescription", { location: hotel.location, city: hotel.city });
    }
    return hotel.description;
}

function localizedHotelType(type) {
    const keys = {
        "Budget stay": "categoryBudget",
        "Affordable stay": "categoryAffordable",
        "Mid-range stay": "categoryMid",
        "Premium stay": "categoryPremium",
        "Luxury stay": "categoryLuxury"
    };
    return keys[type] ? t(keys[type]) : type;
}

function localizedSafetyFeature(feature) {
    const keys = {
        "24/7 reception": "reception",
        "CCTV in common areas": "cctv",
        "Secure entry systems": "secureEntry",
        "Well-lit common areas": "wellLit",
        "Emergency contact listed": "emergencyContact",
        "Trained hotel security staff": "trainedSecurity"
    };
    return keys[feature] ? t(keys[feature]) : feature;
}

function localizedBookingStatus(status) {
    return status === "CANCELLED" ? t("cancelled") : t("confirmedDemo");
}

function showStatus(message, isError = false) {
    statusMessage.textContent = message;
    statusMessage.style.color = isError ? "#a34a3c" : "";
}

function formatPrice(price) {
    return new Intl.NumberFormat(locales.languages[activeLanguage].locale, {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}

function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
        element.className = className;
    }
    if (text !== undefined) {
        element.textContent = text;
    }
    return element;
}

async function requestJson(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json();
    if (!response.ok) {
        throw new Error(localizeError(data.error || t("requestFailed")));
    }
    return data;
}

async function fetchHotels(url, loadingMessage) {
    const requestId = ++requestNumber;
    showStatus(loadingMessage);
    resultCount.textContent = "";
    hotelGrid.replaceChildren();
    try {
        const data = await requestJson(url);
        if (requestId !== requestNumber) {
            return [];
        }
        currentHotels = data.hotels;
        currentHotels.forEach((hotel) => hotelCache.set(hotel.id, hotel));
        showStatus("");
        return currentHotels;
    } catch (error) {
        if (requestId === requestNumber) {
            currentHotels = [];
            showStatus(localizeError(error.message), true);
            renderHotels([]);
        }
        return [];
    }
}

function selectedPreferences() {
    return Array.from(document.querySelectorAll('input[name="facility"]:checked'))
        .map((input) => input.value);
}

function createSearchUrl(endpoint = "/api/hotels") {
    const parameters = new URLSearchParams();
    parameters.set("city", document.querySelector("#city").value);
    const budget = document.querySelector("#budget").value.trim();
    if (budget) {
        parameters.set("budget", budget);
    }
    const preferences = selectedPreferences();
    parameters.set("wifi", String(preferences.includes("wifi")));
    parameters.set("pool", String(preferences.includes("pool")));
    parameters.set("breakfast", String(preferences.includes("breakfast")));
    parameters.set("parking", String(preferences.includes("parking")));
    parameters.set("womenFriendly", String(document.querySelector("#women-friendly").checked));
    return `${endpoint}?${parameters.toString()}`;
}

function setResultHeading(title, eyebrow) {
    resultsTitle.textContent = title;
    resultsEyebrow.textContent = eyebrow;
}

async function searchHotels() {
    savedOnly = false;
    document.querySelector("#saved-toggle").setAttribute("aria-pressed", "false");
    setResultHeading(t("defaultResultsTitle"), t("defaultResultsEyebrow"));
    const hotels = await fetchHotels(createSearchUrl(), t("findingStays"));
    renderHotels(hotels);
}

async function findNearbyHotels() {
    savedOnly = false;
    document.querySelector("#saved-toggle").setAttribute("aria-pressed", "false");
    const city = document.querySelector("#city").value;
    setResultHeading(t("nearbyResultsTitle", { city }), t("nearbyResultsEyebrow"));
    const parameters = new URLSearchParams({ city });
    const hotels = await fetchHotels(`/api/hotels/nearby?${parameters.toString()}`,
        t("nearbyLoading", { city }));
    renderHotels(hotels);
}

async function showSavedHotels() {
    savedOnly = !savedOnly;
    const button = document.querySelector("#saved-toggle");
    button.setAttribute("aria-pressed", String(savedOnly));
    if (!savedOnly) {
        await searchHotels();
        return;
    }
    setResultHeading(t("savedResultsTitle"), t("savedResultsEyebrow"));
    if (savedHotels.length === 0) {
        currentHotels = [];
        showStatus("");
        renderHotels([]);
        return;
    }
    const allHotels = await fetchHotels("/api/hotels", t("loadingSaved"));
    renderHotels(allHotels.filter((hotel) => savedHotels.includes(hotel.id)));
}

function renderHotels(hotels) {
    const visibleHotels = savedOnly
        ? hotels.filter((hotel) => savedHotels.includes(hotel.id))
        : hotels;
    const orderedHotels = visibleHotels.slice();
    if (sortOrder.value === "price-low") {
        orderedHotels.sort((first, second) => first.pricePerNight - second.pricePerNight);
    } else if (sortOrder.value === "rating-high") {
        orderedHotels.sort((first, second) => second.rating - first.rating
            || first.pricePerNight - second.pricePerNight);
    }
    hotelGrid.replaceChildren();
    resultCount.textContent = `${orderedHotels.length} ${orderedHotels.length === 1 ? t("stay") : t("stays")}`;

    if (orderedHotels.length === 0) {
        const empty = createElement("div", "empty-state");
        const title = createElement("strong", "",
            savedOnly ? t("noSaved") : t("noMatch"));
        const message = savedOnly
            ? t("saveHint")
            : t("noMatchHint");
        empty.append(title, document.createTextNode(message));
        hotelGrid.append(empty);
        return;
    }

    for (const hotel of orderedHotels) {
        hotelCache.set(hotel.id, hotel);
        hotelGrid.append(createHotelCard(hotel));
    }
    renderSafetyComparison();
}

function createHotelCard(hotel) {
    const card = createElement("article", "hotel-card");
    const photoWrap = createElement("div", "hotel-photo-wrap");
    const photo = createElement("img", "hotel-photo");
    photo.src = hotel.imageUrl;
    photo.alt = t("viewImage", { name: hotel.name });
    photo.loading = "lazy";
    photo.referrerPolicy = "no-referrer";
    photo.addEventListener("error", () => {
        photo.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80";
    }, { once: true });

    const type = createElement("span", "hotel-type", localizedHotelType(hotel.hotelType));
    const favorite = createElement("button",
        `favorite-button${savedHotels.includes(hotel.id) ? " is-saved" : ""}`,
        savedHotels.includes(hotel.id) ? "♥" : "♡");
    favorite.type = "button";
    favorite.setAttribute("aria-label", savedHotels.includes(hotel.id)
        ? t("removeSavedHotel") : t("saveHotel"));
    favorite.setAttribute("aria-pressed", String(savedHotels.includes(hotel.id)));
    favorite.addEventListener("click", () => toggleFavorite(hotel.id));
    photoWrap.append(photo, type, favorite);

    const content = createElement("div", "hotel-content");
    content.append(createElement("div", "hotel-location", `${hotel.location} · ${hotel.city}`));
    const nameLine = createElement("div", "hotel-name-line");
    nameLine.append(createElement("h3", "hotel-name", hotel.name));
    const rating = createElement("div", "hotel-rating");
    rating.append(createElement("span", "", "★"), document.createTextNode(` ${hotel.rating.toFixed(1)}`));
    nameLine.append(rating);
    content.append(nameLine);

    const matchRow = createElement("div", "match-row");
    matchRow.append(createElement("span", "match-label", t("yourMatch")));
    const track = createElement("div", "match-track");
    const fill = createElement("div", "match-fill");
    fill.style.width = `${Math.max(0, Math.min(100, hotel.matchingPercentage))}%`;
    track.append(fill);
    matchRow.append(track, createElement("span", "match-value", `${hotel.matchingPercentage}%`));
    content.append(matchRow);

    const facilityList = createElement("div", "hotel-facilities");
    for (const facility of hotel.facilities.slice(0, 3)) {
        facilityList.append(createElement("span", "facility-tag", localizedFacility(facility)));
    }
    content.append(facilityList);

    const bottom = createElement("div", "hotel-bottom");
    const price = createElement("div", "hotel-price");
    price.append(createElement("strong", "", formatPrice(hotel.pricePerNight)),
        createElement("span", "", t("perNightSample")));
    const actions = createElement("div", "card-actions");
    const details = createElement("button", "card-action", t("viewDetails"));
    details.type = "button";
    details.addEventListener("click", () => openHotelDetails(hotel.id));
    const book = createElement("button", "card-action primary", t("preBook"));
    book.type = "button";
    book.addEventListener("click", () => openBookingForm(hotel));
    actions.append(details, book);
    bottom.append(price, actions);
    content.append(bottom);

    const compareButton = createElement("button", "card-action safety-card-button",
        comparedHotelIds.includes(hotel.id) ? t("selectedSafety") : t("compareSafety"));
    compareButton.type = "button";
    compareButton.setAttribute("aria-pressed", String(comparedHotelIds.includes(hotel.id)));
    compareButton.disabled = !comparedHotelIds.includes(hotel.id) && comparedHotelIds.length >= 3;
    compareButton.addEventListener("click", () => toggleSafetyComparison(hotel));
    content.append(compareButton);
    card.append(photoWrap, content);
    return card;
}

function toggleFavorite(hotelId) {
    if (savedHotels.includes(hotelId)) {
        savedHotels = savedHotels.filter((id) => id !== hotelId);
    } else {
        savedHotels = [...savedHotels, hotelId];
    }
    persistSavedHotels();
    renderHotels(currentHotels);
}

function toggleSafetyComparison(hotel) {
    if (comparedHotelIds.includes(hotel.id)) {
        comparedHotelIds.splice(comparedHotelIds.indexOf(hotel.id), 1);
    } else if (comparedHotelIds.length < 3) {
        comparedHotelIds.push(hotel.id);
    }
    hotelCache.set(hotel.id, hotel);
    renderHotels(currentHotels);
}

function renderSafetyComparison() {
    comparison.replaceChildren();
    const hotels = comparedHotelIds.map((id) => hotelCache.get(id)).filter(Boolean);
    if (hotels.length === 0) {
        comparison.append(createElement("p", "comparison-empty",
            t("noHotelsSelected")));
        return;
    }

    const table = createElement("table", "safety-table");
    const head = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const featureHeading = createElement("th", "", t("feature"));
    featureHeading.scope = "col";
    headerRow.append(featureHeading);
    for (const hotel of hotels) {
        const heading = document.createElement("th");
        heading.scope = "col";
        const name = createElement("span", "", hotel.name);
        const remove = createElement("button", "safety-remove", t("remove"));
        remove.type = "button";
        remove.setAttribute("aria-label", `${t("remove")} ${hotel.name} ${t("fromComparison")}`);
        remove.addEventListener("click", () => toggleSafetyComparison(hotel));
        heading.append(name, document.createTextNode(" "), remove);
        headerRow.append(heading);
    }
    head.append(headerRow);
    const body = document.createElement("tbody");
    const featureNames = hotelSafetyFeatures(hotels[0]);
    for (const feature of featureNames) {
        const row = document.createElement("tr");
        row.append(createElement("th", "", localizedSafetyFeature(feature.name)));
        for (const hotel of hotels) {
            const listed = hotel.safetyInfo.features.some((item) => item.name === feature.name && item.listed);
            const cell = createElement("td", listed ? "safety-listed" : "safety-not-listed",
                listed ? t("listedDemo") : t("notListedDemo"));
            row.append(cell);
        }
        body.append(row);
    }
    table.append(head, body);
    comparison.append(table);
}

function hotelSafetyFeatures(hotel) {
    return hotel.safetyInfo && Array.isArray(hotel.safetyInfo.features)
        ? hotel.safetyInfo.features : [];
}

function addFacilityTags(container, facilities) {
    const list = createElement("div", "hotel-facilities");
    for (const facility of facilities) {
        list.append(createElement("span", "facility-tag", facility));
    }
    container.append(list);
}

function renderDetailsSafety(container, safetyInfo) {
    const section = createElement("section", "details-safety");
    section.append(createElement("h3", "", t("safetyInfo")));
    const list = document.createElement("ul");
    const features = safetyInfo && Array.isArray(safetyInfo.features) ? safetyInfo.features : [];
    for (const feature of features) {
        list.append(createElement("li", "", `${localizedSafetyFeature(feature.name)}: ${
            feature.listed ? t("listed") : t("notListed")}`));
    }
    section.append(list);
    section.append(createElement("p", "details-safety-notice",
        t("safetyNotice")));
    container.append(section);
}

async function openHotelDetails(hotelId) {
    const detailRequestId = ++detailRequestNumber;
    detailsDialog.dataset.hotelId = hotelId;
    const content = document.querySelector("#details-content");
    content.replaceChildren(createElement("p", "status-message", t("loadingDetails")));
    if (!detailsDialog.open) {
        detailsDialog.showModal();
    }
    try {
        const hotel = await requestJson(`/api/hotels/${encodeURIComponent(hotelId)}`);
        if (detailRequestId !== detailRequestNumber) {
            return;
        }
        hotelCache.set(hotel.id, hotel);
        content.replaceChildren();
        const image = createElement("img", "details-image");
        image.src = hotel.imageUrl;
        image.alt = t("viewImage", { name: hotel.name });
        image.referrerPolicy = "no-referrer";
        const body = createElement("div", "details-body");
        const heading = createElement("div", "details-heading");
        const name = createElement("div");
        name.append(createElement("p", "eyebrow", localizedHotelType(hotel.hotelType).toUpperCase()));
        name.append(createElement("h2", "", hotel.name));
        name.append(createElement("p", "", `${hotel.location} · ${hotel.city}`));
        heading.append(name, createElement("div", "hotel-rating", `★ ${hotel.rating.toFixed(1)}`));
        body.append(heading);
        body.append(createElement("p", "details-description", localizedHotelDescription(hotel)));
        body.append(createElement("p", "details-contact",
            `${t("contactNotVerified")} ${hotel.contactNumber}`));
        body.append(createElement("p", "details-contact",
            `${t("samplePrice")} ${formatPrice(hotel.pricePerNight)} ${t("perNightShort")}`));
        addFacilityTags(body, hotel.facilities.map(localizedFacility));
        renderDetailsSafety(body, hotel.safetyInfo);
        const bookButton = createElement("button", "search-button details-book");
        bookButton.type = "button";
        bookButton.append(createElement("span", "", t("requestPreBooking")),
            createElement("span", "button-arrow", "↗"));
        bookButton.addEventListener("click", () => {
            detailsDialog.close();
            openBookingForm(hotel);
        });
        body.append(bookButton);
        content.append(image, body);
    } catch (error) {
        if (detailRequestId === detailRequestNumber) {
            content.replaceChildren(createElement("p", "status-message", localizeError(error.message)));
        }
    }
}

function openBookingForm(hotel) {
    bookingQuote = undefined;
    bookingConfirmation = undefined;
    const form = document.querySelector("#booking-form");
    form.reset();
    document.querySelector("#booking-hotel-id").value = hotel.id;
    document.querySelector("#booking-hotel-name").textContent = `${hotel.name} · ${hotel.city}`;
    document.querySelector("#booking-message").textContent = "";
    document.querySelector("#booking-message").classList.remove("is-error");
    const review = document.querySelector("#booking-review");
    review.replaceChildren();
    review.hidden = true;
    document.querySelector("#review-booking").hidden = false;
    document.querySelector("#confirm-booking").hidden = true;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minimumDate = tomorrow.toISOString().slice(0, 10);
    const checkIn = form.elements.checkIn;
    const checkOut = form.elements.checkOut;
    checkIn.min = minimumDate;
    checkOut.min = minimumDate;
    bookingDialog.showModal();
}

function formDataBody(form) {
    return new URLSearchParams(new FormData(form));
}

function renderBookingQuote(quote) {
    const review = document.querySelector("#booking-review");
    review.replaceChildren();
    review.append(createElement("h3", "", t("reviewEstimate")));
    review.append(createElement("p", "", `${quote.hotelName} · ${quote.nights} ${
        t(        quote.nights === 1 ? "night" : "nights")} · ${quote.rooms} ${
        t(quote.rooms === 1 ? "room" : "rooms")} · ${quote.guests} ${
        t(quote.guests === 1 ? "guest" : "guests")}`));
    review.append(createElement("p", "", `${formatPrice(quote.pricePerNight)} ${t("perRoomNight")}`));
    review.append(createElement("p", "booking-estimate-total",
        `${t("estimatedTotal")}: ${formatPrice(quote.totalAmount)}`));
    review.append(createElement("p", "booking-policy", t("cancellationPolicyText")));
    review.append(createElement("p", "booking-policy", t("bookingProjectNotice")));
    review.hidden = false;
    document.querySelector("#booking-message").textContent = "";
    document.querySelector("#review-booking").hidden = true;
    document.querySelector("#confirm-booking").hidden = false;
}

async function reviewBooking(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
        return;
    }
    const button = document.querySelector("#review-booking");
    button.disabled = true;
    try {
        const quote = await requestJson("/api/bookings/quote", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: formDataBody(form)
        });
        bookingQuote = quote;
        bookingConfirmation = undefined;
        renderBookingQuote(quote);
    } catch (error) {
        setBookingMessage(localizeError(error.message), true);
    } finally {
        button.disabled = false;
    }
}

function setBookingMessage(message, isError) {
    const output = document.querySelector("#booking-message");
    output.textContent = message;
    output.classList.toggle("is-error", Boolean(isError));
}

async function confirmBooking() {
    const button = document.querySelector("#confirm-booking");
    button.disabled = true;
    try {
        const booking = await requestJson("/api/bookings", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: formDataBody(document.querySelector("#booking-form"))
        });
        bookingConfirmation = booking;
        bookingQuote = undefined;
        renderBookingConfirmation(booking);
        await loadBookings();
    } catch (error) {
        setBookingMessage(localizeError(error.message), true);
    } finally {
        button.disabled = false;
    }
}

function renderBookingConfirmation(booking) {
    setBookingMessage(`${t("bookingRecorded")} ${t("bookingId")}: ${booking.bookingId}. `
        + t("noRealBooking"), false);
    const review = document.querySelector("#booking-review");
    review.replaceChildren(
        createElement("h3", "", t("bookingConfirmed")),
        createElement("p", "booking-estimate-total", `${t("bookingId")}: ${booking.bookingId}`),
        createElement("p", "booking-policy",
            `${booking.hotelName} · ${booking.checkIn} ${t("toDate")} ${booking.checkOut}`),
        createElement("p", "booking-policy", t("noRealReservation")));
    const viewBookings = createElement("button", "card-action primary", t("viewBookings"));
    viewBookings.type = "button";
    viewBookings.addEventListener("click", async () => {
        bookingDialog.close();
        await loadBookings();
        document.querySelector("#my-bookings").scrollIntoView({ behavior: "smooth" });
    });
    review.append(viewBookings);
    document.querySelector("#confirm-booking").hidden = true;
    document.querySelector("#review-booking").hidden = true;
    review.hidden = false;
}

function bookingFact(label, value) {
    const fact = createElement("div", "booking-fact");
    fact.append(createElement("span", "", label), createElement("strong", "", value));
    return fact;
}

function renderBookingCard(booking) {
    const card = createElement("article", "booking-card");
    const heading = createElement("div", "booking-card-heading");
    const title = createElement("div");
    title.append(createElement("h3", "", booking.hotelName));
    title.append(createElement("p", "booking-id", booking.bookingId));
    heading.append(title, createElement("span",
        `booking-status${booking.status === "CANCELLED" ? " cancelled" : ""}`,
        localizedBookingStatus(booking.status)));
    card.append(heading);

    const facts = createElement("div", "booking-facts");
    facts.append(
        bookingFact(t("guestLabel"), booking.guestName),
        bookingFact(t("phoneLabel"), booking.phoneNumber),
        bookingFact(t("datesLabel"), `${booking.checkIn} → ${booking.checkOut}`),
        bookingFact(t("guestsRooms"), `${booking.guests} · ${booking.rooms}`),
        bookingFact(t("totalLabel"), formatPrice(booking.totalAmount)),
        bookingFact(t("statusLabel"), localizedBookingStatus(booking.status))
    );
    if (booking.status === "CANCELLED") {
        facts.append(bookingFact(t("cancellationCharge"), formatPrice(booking.cancellationCharge)));
    }
    card.append(facts);
    card.append(createElement("p", "booking-cancellation-note",
        t("cancellationNote")));

    const actions = createElement("div", "booking-card-actions");
    const view = createElement("button", "card-action", t("viewBookingDetails"));
    view.type = "button";
    const detail = createElement("div", "booking-detail-expanded");
    detail.hidden = true;
    detail.append(createElement("p", "", `${t("bookingId")}: ${booking.bookingId}`));
    detail.append(createElement("p", "", `${t("guestLabel")}: ${booking.guestName} · ${booking.phoneNumber}`));
    detail.append(createElement("p", "", `${t("datesLabel")}: ${booking.checkIn} – ${booking.checkOut}`));
    detail.append(createElement("p", "", `${t("guests")}: ${booking.guests} · ${t("rooms")}: ${booking.rooms}`));
    detail.append(createElement("p", "", `${t("estimatedTotal")}: ${formatPrice(booking.totalAmount)}`));
    view.addEventListener("click", () => {
        detail.hidden = !detail.hidden;
        view.textContent = detail.hidden ? t("viewBookingDetails") : t("hideBookingDetails");
    });
    actions.append(view);

    if (booking.status !== "CANCELLED") {
        const previewButton = createElement("button", "card-action", t("reviewCancellation"));
        previewButton.type = "button";
        previewButton.addEventListener("click", () => showCancellationQuote(booking, card));
        actions.append(previewButton);
    }
    card.append(actions, detail);
    return card;
}

async function loadBookings() {
    bookingList.replaceChildren(createElement("p", "status-message", t("loadingBookings")));
    try {
        const data = await requestJson("/api/bookings");
        bookingList.replaceChildren();
        if (data.bookings.length === 0) {
            bookingList.append(createElement("p", "booking-empty",
                t("emptyBookings")));
            return;
        }
        for (const booking of data.bookings.slice().reverse()) {
            bookingList.append(renderBookingCard(booking));
        }
    } catch (error) {
        bookingList.replaceChildren(createElement("p", "booking-empty", localizeError(error.message)));
    }
}

async function showCancellationQuote(booking, card) {
    let preview = card.querySelector(".cancellation-preview");
    if (!preview) {
        preview = createElement("div", "cancellation-preview");
        card.append(preview);
    }
    preview.textContent = t("checkingCancellation");
    try {
        const quote = await requestJson(
            `/api/bookings/${encodeURIComponent(booking.bookingId)}/cancellation-quote`);
        preview.replaceChildren(
            createElement("p", "", `${t("applicableCharge")} ${formatPrice(quote.cancellationCharge)}.`),
            createElement("p", "", t("cancellationPolicyText")),
            createElement("p", "", t("bookingProjectNotice")));
        const cancel = createElement("button", "card-action primary", t("confirmCancellation"));
        cancel.type = "button";
        cancel.addEventListener("click", () => cancelBooking(booking.bookingId, preview, cancel));
        preview.append(cancel);
        const keep = createElement("button", "card-action", t("keepBooking"));
        keep.type = "button";
        keep.addEventListener("click", () => preview.remove());
        preview.append(keep);
    } catch (error) {
        preview.textContent = localizeError(error.message);
    }
}

async function cancelBooking(bookingId, preview, button) {
    button.disabled = true;
    try {
        const booking = await requestJson(
            `/api/bookings/${encodeURIComponent(bookingId)}/cancel`, { method: "POST" });
        preview.replaceChildren(
            createElement("strong", "", t("bookingCancelled", { id: booking.bookingId })),
            createElement("p", "", `${t("statusLabel")}: ${localizedBookingStatus(booking.status)}. ${t("cancellationCharge")}: ${
                formatPrice(booking.cancellationCharge)}.`),
            createElement("p", "", t("noRefund")));
        await loadBookings();
    } catch (error) {
        preview.replaceChildren(createElement("p", "", localizeError(error.message)));
        button.disabled = false;
    }
}

function appendChatBubble(message, className, recommendations = []) {
    const messages = document.querySelector("#chat-messages");
    const bubble = createElement("div", `chat-bubble ${className}`);
    bubble.append(createElement("p", "", message));
    if (className === "assistant-bubble") {
        const speak = createElement("button", "chat-suggestion", t("readAloud"));
        speak.type = "button";
        speak.addEventListener("click", () => speakMessage(message));
        bubble.append(speak);
        if (recommendations.length > 0) {
            const list = createElement("ul", "chat-list");
            for (const hotel of recommendations) {
                list.append(createElement("li", "", `${hotel.name} · ${
                    formatPrice(hotel.pricePerNight)} ${t("perNightShort")} · ★ ${hotel.rating.toFixed(1)}/5 · ${
                    t("matchPercent", { value: hotel.matchingPercentage })}`));
            }
            bubble.append(list);
            const show = createElement("button", "chat-suggestion", t("viewTheseHotels"));
            show.type = "button";
            show.addEventListener("click", () => {
                savedOnly = false;
                currentHotels = recommendations;
                currentHotels.forEach((hotel) => hotelCache.set(hotel.id, hotel));
                setResultHeading(t("assistantMatches"), t("assistantRuleBased"));
                showStatus("");
                renderHotels(currentHotels);
                document.querySelector(".results-section").scrollIntoView({ behavior: "smooth" });
            });
            bubble.append(show);
        }
    }
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
}

function speakMessage(message) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        document.querySelector("#chat-speech-note").textContent = t("unsupportedPlayback");
        return;
    }
    const note = document.querySelector("#chat-speech-note");
    try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(message);
        const selectedCode = locales.languages[activeLanguage].code;
        const languagePrefix = selectedCode.split("-")[0].toLowerCase();
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0
                && !voices.some((voice) => voice.lang.toLowerCase().startsWith(languagePrefix))) {
            note.textContent = t("speechLanguageFallback");
        }
        utterance.lang = selectedCode;
        utterance.addEventListener("start", () => {
            if (!note.textContent) {
                note.textContent = t("reading");
            }
        });
        utterance.addEventListener("end", () => {
            note.textContent = "";
        });
        utterance.addEventListener("error", (event) => {
            note.textContent = t("speechPlaybackError");
        });
        window.speechSynthesis.speak(utterance);
    } catch (error) {
        note.textContent = `${t("speechCouldNotPlay")} ${error.message}`;
    }
}

async function sendChatMessage(message) {
    const cleanMessage = message.trim();
    if (!cleanMessage || chatRequestPending) {
        return;
    }
    appendChatBubble(cleanMessage, "user-bubble");
    const input = document.querySelector("#chat-input");
    const sendButton = document.querySelector("#chat-form .chat-send");
    const note = document.querySelector("#chat-speech-note");
    input.value = "";
    chatRequestPending = true;
    sendButton.disabled = true;
    note.textContent = t("processing");
    const form = new URLSearchParams({
        message: locales.normalizeQuery(cleanMessage, activeLanguage),
        city: document.querySelector("#city").value,
        budget: document.querySelector("#budget").value.trim(),
        womenFriendly: String(document.querySelector("#women-friendly").checked)
    });
    const preferences = selectedPreferences();
    form.set("wifi", String(preferences.includes("wifi")));
    form.set("pool", String(preferences.includes("pool")));
    form.set("breakfast", String(preferences.includes("breakfast")));
    form.set("parking", String(preferences.includes("parking")));
    try {
        const response = await requestJson("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: form
        });
        const city = response.hotels.length > 0
            ? response.hotels[0].city : document.querySelector("#city").value;
        const message = response.hotels.length === 0
            ? t("chatNoResults", { city })
            : `${t("chatResultPrefix", { count: response.hotels.length, city })} ${
                response.hotels.map((hotel) => `${hotel.name} — ${formatPrice(hotel.pricePerNight)} ${
                    t("perNightShort")}, ${t("ratingOutOf", {
                        rating: hotel.rating.toFixed(1)
                    })}`).join("; ")}.`;
        appendChatBubble(message, "assistant-bubble", response.hotels);
    } catch (error) {
        appendChatBubble(localizeError(error.message) || t("chatUnavailable"),
            "assistant-bubble");
    } finally {
        chatRequestPending = false;
        sendButton.disabled = false;
        if (note.textContent === t("processing")) {
            note.textContent = "";
        }
    }
}

function setupVoiceInput() {
    const button = document.querySelector("#chat-voice");
    const note = document.querySelector("#chat-speech-note");
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (typeof SpeechRecognition !== "function") {
        button.disabled = true;
        button.title = t("voiceUnavailable");
        note.textContent = t("speechUnsupported");
        return;
    }
    voiceRecognition = new SpeechRecognition();
    voiceRecognition.lang = locales.languages[activeLanguage].code;
    voiceRecognition.continuous = false;
    voiceRecognition.interimResults = true;
    voiceRecognition.maxAlternatives = 1;
    voiceRecognition.addEventListener("start", () => {
        voiceRecognitionActive = true;
        button.classList.add("is-listening");
        button.setAttribute("aria-pressed", "true");
        button.title = t("stopVoiceInput");
        note.textContent = t("listening");
    });
    voiceRecognition.addEventListener("result", (event) => {
        let finalTranscript = "";
        let interimTranscript = "";
        for (let index = 0; index < event.results.length; index++) {
            const result = event.results[index];
            if (result.isFinal) {
                finalTranscript += result[0].transcript;
            } else {
                interimTranscript += result[0].transcript;
            }
        }
        if (finalTranscript.trim()) {
            document.querySelector("#chat-input").value = finalTranscript.trim();
            note.textContent = t("voiceCaptured");
        } else if (interimTranscript.trim()) {
            note.textContent = `Listening… ${interimTranscript.trim()}`;
        }
    });
    voiceRecognition.addEventListener("error", (event) => {
        voiceRecognitionActive = false;
        button.classList.remove("is-listening");
        button.setAttribute("aria-pressed", "false");
        button.title = t("useVoiceInput");
        const errors = {
            "not-allowed": t("micDenied"),
            "service-not-allowed": t("speechBlocked"),
            "audio-capture": t("noMicrophone"),
            "no-speech": t("noSpeech"),
            "network": t("speechNetwork"),
            "aborted": t("voiceStopped"),
            "language-not-supported": t("unsupportedVoiceLanguage")
        };
        note.textContent = errors[event.error]
            || `${t("voiceFailed")} (${event.error}).`;
    });
    voiceRecognition.addEventListener("end", () => {
        voiceRecognitionActive = false;
        button.classList.remove("is-listening");
        button.setAttribute("aria-pressed", "false");
        button.title = t("useVoiceInput");
        if (note.textContent.startsWith(t("listening").slice(0, 5))) {
            note.textContent = t("voiceEnded");
        }
    });
    button.addEventListener("click", () => {
        if (chatRequestPending) {
            note.textContent = t("waitAssistant");
            return;
        }
        if (voiceRecognitionActive) {
            note.textContent = t("finishingVoice");
            voiceRecognition.stop();
            return;
        }
        note.textContent = t("microphoneRequest");
        try {
            voiceRecognition.start();
        } catch (error) {
            voiceRecognitionActive = false;
            button.classList.remove("is-listening");
            button.setAttribute("aria-pressed", "false");
            note.textContent = error.name === "InvalidStateError"
                ? t("voiceAlreadyActive")
                : `${t("speechCouldNotStart")} ${error.message}`;
        }
    });
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchHotels();
});

document.querySelector("#nearby-button").addEventListener("click", findNearbyHotels);
document.querySelector("#saved-toggle").addEventListener("click", showSavedHotels);
sortOrder.addEventListener("change", () => renderHotels(currentHotels));
document.querySelector("#booking-form").addEventListener("submit", reviewBooking);
document.querySelector("#confirm-booking").addEventListener("click", confirmBooking);
document.querySelector("#refresh-bookings").addEventListener("click", loadBookings);
document.querySelector("#chatbot-launcher").addEventListener("click", () => {
    document.querySelector("#chatbot-panel").hidden = false;
    document.querySelector("#chatbot-launcher").setAttribute("aria-expanded", "true");
    document.querySelector("#chat-input").focus();
});
document.querySelector("#chatbot-close").addEventListener("click", () => {
    document.querySelector("#chatbot-panel").hidden = true;
    document.querySelector("#chatbot-launcher").setAttribute("aria-expanded", "false");
});
document.querySelector("#chat-form").addEventListener("submit", (event) => {
    event.preventDefault();
    sendChatMessage(document.querySelector("#chat-input").value);
});
document.querySelector("#chat-input").addEventListener("input", () => {
    const note = document.querySelector("#chat-speech-note");
    if (!chatRequestPending && !voiceRecognitionActive
            && note.textContent === t("voiceCaptured")) {
        note.textContent = "";
    }
});

const languageSelect = document.querySelector("#language-select");
for (const [language, settings] of Object.entries(locales.languages)) {
    const option = document.createElement("option");
    option.value = language;
    option.textContent = settings.label;
    languageSelect.append(option);
}
languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));

for (const dialog of [detailsDialog, bookingDialog]) {
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}

document.querySelector("#booking-form [name='checkIn']").addEventListener("change", (event) => {
    const checkOut = document.querySelector("#booking-form [name='checkOut']");
    if (event.target.value) {
        const dayAfterCheckIn = new Date(`${event.target.value}T00:00:00`);
        dayAfterCheckIn.setDate(dayAfterCheckIn.getDate() + 1);
        checkOut.min = dayAfterCheckIn.toISOString().slice(0, 10);
    }
});

function invalidateBookingQuote() {
    const review = document.querySelector("#booking-review");
    if (!review.hidden && !document.querySelector("#confirm-booking").hidden) {
        review.hidden = true;
        document.querySelector("#confirm-booking").hidden = true;
        document.querySelector("#review-booking").hidden = false;
    }
}

document.querySelector("#booking-form").addEventListener("input", invalidateBookingQuote);
document.querySelector("#booking-form").addEventListener("change", invalidateBookingQuote);

persistSavedHotels();
setupVoiceInput();
applyLanguage(activeLanguage, false);
searchHotels();
loadBookings();
