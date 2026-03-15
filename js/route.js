/* ============================================
   route.js — Animated Route Polyline (V2)
   Updated for Alaska route
   ============================================ */

let routePolyline = null;
let routeSegments = [];
let currentRouteIndex = 0;
let routeAnimationTimer = null;

/**
 * Get route segments for a specific day range
 * Maps day numbers to indices in ROUTE_COORDS
 */
function getRouteSegmentsForDay(dayNumber) {
    const dayToRouteIndex = {
        1: 6,     // Roma → LA
        2: 7,     // Hollywood
        3: 8,     // Santa Monica
        4: 10,    // Austin TX
        5: 11,    // Houston TX
        6: 14,    // Washington DC
        7: 15,    // Lincoln Memorial
        8: 17,    // Times Square
        9: 18,    // Statue of Liberty
        10: 19,   // Empire State
        11: 24,   // Denali Alaska
        12: 25,   // Fairbanks Alaska
        13: 26,   // Anchorage
        14: 34    // Anchorage → Roma (full route)
    };

    return dayToRouteIndex[dayNumber] || 0;
}

/**
 * Draw route up to a specific day with animation
 */
function drawRouteToDay(dayNumber, animate = true) {
    const targetIndex = getRouteSegmentsForDay(dayNumber);
    const coords = ROUTE_COORDS.slice(0, targetIndex + 1);

    // Remove existing route
    if (routePolyline) {
        map.removeLayer(routePolyline);
    }

    // Remove existing segments
    routeSegments.forEach(seg => map.removeLayer(seg));
    routeSegments = [];

    if (animate) {
        animateRoute(coords, dayNumber);
    } else {
        routePolyline = L.polyline(coords, {
            color: '#667eea',
            weight: 3,
            opacity: 0.8,
            smoothFactor: 1.5,
            dashArray: null
        }).addTo(map);

        const glowLine = L.polyline(coords, {
            color: '#667eea',
            weight: 8,
            opacity: 0.15,
            smoothFactor: 1.5
        }).addTo(map);
        routeSegments.push(glowLine);
    }
}

/**
 * Animate route drawing progressively
 */
function animateRoute(coords, dayNumber) {
    if (routeAnimationTimer) {
        clearInterval(routeAnimationTimer);
    }

    let currentIndex = 1;
    const drawSpeed = 50;

    const glowLine = L.polyline([], {
        color: '#667eea',
        weight: 8,
        opacity: 0.15,
        smoothFactor: 1.5
    }).addTo(map);
    routeSegments.push(glowLine);

    routePolyline = L.polyline([], {
        color: '#667eea',
        weight: 3,
        opacity: 0.8,
        smoothFactor: 1.5
    }).addTo(map);

    routeAnimationTimer = setInterval(() => {
        if (currentIndex >= coords.length) {
            clearInterval(routeAnimationTimer);
            routeAnimationTimer = null;

            // Check if Alaska day with snow trigger
            const day = TRIP_DATA.find(d => d.day === dayNumber);
            if (day && day.triggerSnow) {
                setTimeout(() => triggerAlaskaEffect(), 500);
            }
            return;
        }

        routePolyline.addLatLng(coords[currentIndex]);
        glowLine.addLatLng(coords[currentIndex]);
        currentIndex++;
    }, drawSpeed);
}

/**
 * Draw the full route at once (no animation)
 */
function drawFullRoute() {
    if (routePolyline) {
        map.removeLayer(routePolyline);
    }
    routeSegments.forEach(seg => map.removeLayer(seg));
    routeSegments = [];

    const glowLine = L.polyline(ROUTE_COORDS, {
        color: '#667eea',
        weight: 8,
        opacity: 0.1,
        smoothFactor: 1.5
    }).addTo(map);
    routeSegments.push(glowLine);

    routePolyline = L.polyline(ROUTE_COORDS, {
        color: '#667eea',
        weight: 3,
        opacity: 0.7,
        smoothFactor: 1.5,
        dashArray: '10, 5'
    }).addTo(map);
}

/**
 * Clear all route graphics
 */
function clearRoute() {
    if (routePolyline) {
        map.removeLayer(routePolyline);
        routePolyline = null;
    }
    routeSegments.forEach(seg => map.removeLayer(seg));
    routeSegments = [];
    if (routeAnimationTimer) {
        clearInterval(routeAnimationTimer);
        routeAnimationTimer = null;
    }
}
