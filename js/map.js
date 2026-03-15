/* ============================================
   map.js — Leaflet Map Initialization
   ============================================ */

let map = null;
let tileLayer = null;

/**
 * Initialize the Leaflet map
 */
function initMap() {
    // Create map centered on Atlantic (shows both Italy and US)
    map = L.map('map', {
        center: [30, -40],
        zoom: 3,
        minZoom: 2,
        maxZoom: 18,
        zoomControl: false,
        scrollWheelZoom: true,
        worldCopyJump: true
    });

    // Add zoom control to top-right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // CartoDB Dark Matter tiles for dark aesthetic
    tileLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);

    return map;
}

/**
 * Fly to a specific location on the map
 */
function flyToLocation(coords, zoom = 10, duration = 2) {
    if (map) {
        map.flyTo(coords, zoom, {
            duration: duration,
            easeLinearity: 0.25
        });
    }
}

/**
 * Reset map view to show full route
 */
function resetMapView() {
    if (map) {
        map.flyTo([30, -40], 3, { duration: 1.5 });
    }
}

/**
 * Invalidate map size (call after showing/hiding)
 */
function refreshMap() {
    if (map) {
        setTimeout(() => map.invalidateSize(), 100);
    }
}
