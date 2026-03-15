/* ============================================
   flight.js — Flight Details Display
   ============================================ */

/**
 * Populate the flight details card with realistic data
 */
function populateFlightDetails() {
    const container = document.getElementById('flight-info-grid');
    if (!container) return;

    const infoItems = [
        { label: 'Compagnia', value: FLIGHT_DETAILS.airline, icon: '🛩️' },
        { label: 'Aereo', value: FLIGHT_DETAILS.aircraft, icon: '✈️' },
        { label: 'Volo', value: FLIGHT_DETAILS.flightNumber, icon: '🎫' },
        { label: 'Durata', value: FLIGHT_DETAILS.duration, icon: '⏱️' },
        { label: 'Distanza', value: FLIGHT_DETAILS.distance, icon: '📏' },
        { label: 'Classe', value: FLIGHT_DETAILS.classType, icon: '💺' },
        { label: 'Pasti', value: FLIGHT_DETAILS.meals, icon: '🍽️' },
        { label: 'Bagaglio', value: FLIGHT_DETAILS.baggage, icon: '🧳' },
        { label: 'Intrattenimento', value: FLIGHT_DETAILS.entertainment, icon: '🎬' },
        { label: 'Sedile', value: FLIGHT_DETAILS.seat, icon: '🛋️' },
        { label: 'Lounge', value: FLIGHT_DETAILS.lounge, icon: '🥂' }
    ];

    container.innerHTML = infoItems.map((item, i) => `
        <div class="flight-info-item animate-fade-in-up delay-${(i % 4 + 1) * 100}" style="animation-delay: ${i * 0.08}s">
            <div class="flight-info-label">${item.icon} ${item.label}</div>
            <div class="flight-info-value">${item.value}</div>
        </div>
    `).join('');

    // Set airport info
    setTextContent('departure-code', 'FCO');
    setTextContent('departure-name', FLIGHT_DETAILS.departure);
    setTextContent('departure-time', FLIGHT_DETAILS.departure_time);
    setTextContent('arrival-code', 'LAX');
    setTextContent('arrival-name', FLIGHT_DETAILS.arrival);
    setTextContent('arrival-time', FLIGHT_DETAILS.arrival_time);
    setTextContent('flight-duration-text', FLIGHT_DETAILS.duration);
    setTextContent('flight-price-value', FLIGHT_DETAILS.price);
    setTextContent('flight-price-economy', `Economy a partire da ${FLIGHT_DETAILS.priceEconomy}`);
}

/**
 * Helper: set text content safely
 */
function setTextContent(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

/**
 * Show the flight details section with animations
 */
function showFlightDetails() {
    populateFlightDetails();
    const section = document.getElementById('flight-details');
    if (section) {
        section.classList.remove('hidden');
        section.scrollIntoView({ behavior: 'smooth' });

        // Animate children
        const card = section.querySelector('.flight-card');
        if (card) {
            card.classList.add('animate-fade-in-scale');
        }
    }
}
