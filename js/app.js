/* ============================================
   app.js — Main Application Orchestrator (V2)
   ============================================ */

let currentDay = 0;
let mapInitialized = false;

/**
 * Initialize the application
 */
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    animateHero();
});

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    const startBtn = document.getElementById('btn-start');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            showFlightDetails();
        });
    }

    const exploreBtn = document.getElementById('btn-explore');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            goToMap();
        });
    }

    const snowBtn = document.getElementById('btn-remove-snow');
    if (snowBtn) {
        snowBtn.addEventListener('click', removeSnow);
    }

    const backBtn = document.getElementById('btn-back-intro');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            document.getElementById('intro').classList.remove('hidden');
            document.getElementById('flight-details').classList.add('hidden');
            document.getElementById('map-section').classList.add('hidden');
            document.querySelector('.timeline-bar').classList.remove('active');
            document.getElementById('intro').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

/**
 * Animate hero section on load
 */
function animateHero() {
    const badge = document.querySelector('.hero-badge');
    const title = document.querySelector('.hero-title');
    const subtitle = document.querySelector('.hero-subtitle');
    const stats = document.querySelector('.hero-stats');
    const btn = document.getElementById('btn-start');

    if (badge) badge.classList.add('animate-fade-in-down');
    if (title) { title.classList.add('animate-fade-in-up'); title.style.animationDelay = '0.2s'; }
    if (subtitle) { subtitle.classList.add('animate-fade-in-up'); subtitle.style.animationDelay = '0.4s'; }
    if (stats) { stats.classList.add('animate-fade-in-up'); stats.style.animationDelay = '0.6s'; }
    if (btn) { btn.classList.add('animate-fade-in-up'); btn.style.animationDelay = '0.8s'; }
}

/**
 * Transition to the map section
 */
function goToMap() {
    const mapSection = document.getElementById('map-section');
    if (mapSection) {
        mapSection.classList.remove('hidden');

        if (!mapInitialized) {
            initMap();
            mapInitialized = true;
        }

        mapSection.scrollIntoView({ behavior: 'smooth' });

        setTimeout(() => {
            refreshMap();
            buildTimeline();
            showTimeline();
            drawFullRoute();
            addAllMarkers();
            currentDay = 0;
        }, 500);
    }
}

/**
 * Build the timeline bar with day buttons
 */
function buildTimeline() {
    const container = document.getElementById('timeline-days');
    if (!container || container.children.length > 0) return;

    TRIP_DATA.forEach((day) => {
        const btn = document.createElement('button');
        btn.className = 'timeline-day';
        btn.setAttribute('data-day', day.day);
        btn.innerHTML = `${day.day}<span class="emoji">${day.emoji}</span>`;
        btn.title = `Day ${day.day}: ${day.city}`;
        btn.addEventListener('click', () => navigateToDay(day.day));
        container.appendChild(btn);
    });
}

/**
 * Show the timeline bar
 */
function showTimeline() {
    const bar = document.querySelector('.timeline-bar');
    if (bar) bar.classList.add('active');
}

/**
 * Navigate to a specific day
 */
function navigateToDay(dayNumber) {
    currentDay = dayNumber;
    const day = TRIP_DATA.find(d => d.day === dayNumber);
    if (!day) return;

    // Update timeline UI
    updateTimelineUI(dayNumber);

    // Update timeline info
    setTextContent('timeline-current-city', `${day.emoji} ${day.city}`);
    setTextContent('timeline-current-activity', day.activity);

    // Fly to location
    let zoom = 10;
    if (day.isAlaska) zoom = 6;
    if (day.isTransit) zoom = 5;
    if (dayNumber === 14) zoom = 4; // Show the return route
    flyToLocation(day.coords, zoom);

    // Redraw route
    drawRouteToDay(dayNumber, true);

    // Show markers
    addMarkersUpToDay(dayNumber);

    // Open popup after flying
    if (dayNumber === 14) {
        // Final day handling
        setTimeout(() => {
            openMarkerPopup(dayNumber);
            // Suggest the summary after a short delay
            setTimeout(showTripSummary, 4000);
        }, 2500);
    } else {
        setTimeout(() => openMarkerPopup(dayNumber), 2500);
    }

    // Trigger Alaska snow on day 12
    if (day.triggerSnow) {
        setTimeout(() => triggerAlaskaEffect(), 3000);
    }
}

/**
 * Calculate total expenses and prepare the data for the UI
 */
function updateExpenseData() {
    let totalSpent = 0;
    const paymentRows = [];

    TRIP_DATA.forEach(day => {
        // Hotel cost
        if (day.hotel && day.hotel.price) {
            totalSpent += day.hotel.price;
            paymentRows.push({ day: day.day, category: '🏨 Hotel', desc: day.hotel.name, cost: day.hotel.price });
        }
        // Activities costs
        if (day.activities) {
            day.activities.forEach(act => {
                if (act.price) {
                    totalSpent += act.price;
                    paymentRows.push({ day: day.day, category: '🎯 Attività', desc: act.text, cost: act.price });
                }
            });
        }
        // Food costs (base)
        if (day.foodPrice) {
            totalSpent += day.foodPrice;
            paymentRows.push({ day: day.day, category: '🍴 Cibo', desc: `Pasti a ${day.city}`, cost: day.foodPrice });
        }
    });

    // Update Summary Stats
    const totalSpentEl = document.getElementById('summary-total-spent');
    const budgetLeftEl = document.getElementById('summary-budget-left');
    if (totalSpentEl) totalSpentEl.textContent = `€${totalSpent.toLocaleString()}`;
    if (budgetLeftEl) {
        const remaining = (typeof BUDGET_INIZIALE !== 'undefined' ? BUDGET_INIZIALE : 250000) - totalSpent;
        budgetLeftEl.textContent = `€${remaining.toLocaleString()}`;
    }
    
    // States List
    const statesList = document.getElementById('summary-states-list');
    if (statesList) {
        statesList.innerHTML = '';
        if (typeof STATES_VISITED !== 'undefined') {
            STATES_VISITED.forEach(s => {
                const li = document.createElement('li');
                li.innerHTML = `<span>${s.emoji}</span> ${s.name}`;
                statesList.appendChild(li);
            });
        }
    }

    // Images Checklist
    const checklist = document.getElementById('summary-images-checklist');
    if (checklist) {
        checklist.innerHTML = '';
        const needs = [
            "Selfie Walk of Fame", "Panorama dal Griffith", "Shopping Rodeo Drive",
            "Tramonto a Malibu", "BBQ da Franklin (Texas)", "NASA Space Center", 
            "White House (DC)", "Lincoln Memorial", "Statua della Libertà", 
            "Times Square (Night)", "Broadway Show", "Grizzly in Alaska", 
            "Slitta con Husky", "Aurora Boreale", "King Crab Feast"
        ];
        needs.forEach(n => {
            const li = document.createElement('li');
            li.textContent = n;
            checklist.appendChild(li);
        });
    }

    // Build Payment Detail Table
    const tableBody = document.getElementById('payment-table-body');
    if (tableBody) {
        tableBody.innerHTML = '';
        paymentRows.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>Giorno ${row.day}</td>
                <td>${row.category}</td>
                <td>${row.desc}</td>
                <td>€${row.cost.toLocaleString()}</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    const finalTotalEl = document.getElementById('payment-final-total');
    if (finalTotalEl) finalTotalEl.textContent = `€${totalSpent.toLocaleString()}`;

    return totalSpent;
}

/**
 * Show the summary overlay
 */
function showTripSummary() {
    updateExpenseData();
    const overlay = document.getElementById('trip-summary');
    if (overlay) overlay.classList.remove('hidden');
}

/**
 * Toggle the payment details modal
 */
function togglePaymentDetails() {
    const modal = document.getElementById('payment-modal');
    if (modal) {
        if (modal.classList.contains('hidden')) {
            updateExpenseData(); // Ensure data is fresh when opening
        }
        modal.classList.toggle('hidden');
    }
}

/**
 * Update timeline button states
 */
function updateTimelineUI(activeDay) {
    const buttons = document.querySelectorAll('.timeline-day');
    buttons.forEach(btn => {
        const day = parseInt(btn.getAttribute('data-day'));
        btn.classList.remove('active', 'visited');
        if (day === activeDay) {
            btn.classList.add('active');
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        } else if (day < activeDay) {
            btn.classList.add('visited');
        }
    });
}

/**
 * Play all days sequentially
 */
function playAllDays() {
    let dayIndex = 0;

    function playNext() {
        if (dayIndex >= TRIP_DATA.length) return;
        navigateToDay(TRIP_DATA[dayIndex].day);
        dayIndex++;
        setTimeout(playNext, 5000);
    }

    playNext();
}
