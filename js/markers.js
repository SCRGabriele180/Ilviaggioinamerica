/* ============================================
   markers.js — Map Markers & Popup Content (V2)
   Now with multi-activity lists and photo galleries
   ============================================ */

let markers = [];

/**
 * Create a custom Leaflet divIcon for a marker
 */
function createMarkerIcon(day) {
    let className = 'custom-marker marker-default';
    let emoji = day.emoji;
    let size = [40, 40];

    if (day.isWhiteHouse) {
        className = 'custom-marker marker-whitehouse';
        emoji = '🏛️';
        size = [50, 50];
    } else if (day.isAlaska) {
        className = 'custom-marker marker-alaska';
        emoji = day.emoji;
        size = [46, 46];
    } else if (day.foodDescription && !day.isTransit) {
        className = 'custom-marker marker-food';
        emoji = '🍔'; // Specific emoji for food markers
    } else if (day.isTransit) {
        className = 'custom-marker marker-transit';
        emoji = '✈️';
    }

    // Fallback icon based on emoji from data if possible
    let innerHTML = emoji || '📍'; // Use the determined emoji, or a default pin if none

    return L.divIcon({
        className: className,
        html: `<span>${innerHTML}</span>`,
        iconSize: size,
        iconAnchor: [size[0] / 2, size[1] / 2],
        popupAnchor: [0, -size[1] / 2 - 5]
    });
}

/**
 * Generate Instagram-style popup HTML content with activity list
 */
function createPopupContent(day) {
    const hasPhoto = day.photo && day.photo !== null;
    const imageHTML = hasPhoto
        ? `<img src="${day.photo}" alt="${day.city}" class="popup-image" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
           <div class="popup-image-placeholder" style="display:none">${day.emoji}</div>`
        : `<div class="popup-image-placeholder">${day.emoji}</div>`;

    const foodHTML = day.foodDescription
        ? `<div class="popup-food">
               <div class="popup-food-label">🍽️ Food Tip</div>
               ${day.foodDescription}
           </div>`
        : '';

    const hotelHTML = day.hotel
        ? `<div class="popup-hotel">
               <div class="popup-hotel-label">${day.hotel.emoji || '🏨'} Premium Hotel</div>
               <div class="popup-hotel-info">
                   <span class="hotel-name">${day.hotel.name}</span>
                   <span class="hotel-cost">${day.hotel.cost}</span>
               </div>
           </div>`
        : '';

    // Build activity list HTML with hover photo previews
    let activitiesHTML = '';
    if (day.activities && day.activities.length > 0) {
        const activityItems = day.activities.map((a, idx) => {
            const actText = typeof a === 'string' ? a : a.text;
            const actPhoto = typeof a === 'object' && a.photo ? a.photo : null;

            if (actPhoto) {
                return `<li class="has-photo" data-photo="${actPhoto}">
                    <span class="activity-text">${actText}</span>
                    <div class="activity-photo-preview">
                        <img src="${actPhoto}" alt="" loading="lazy" onerror="this.parentElement.style.display='none'">
                    </div>
                </li>`;
            }
            return `<li><span class="activity-text">${actText}</span></li>`;
        }).join('');

        activitiesHTML = `
            <div class="popup-activities">
                <div class="popup-activities-label">📋 Programma del giorno</div>
                <ul class="popup-activity-list">
                    ${activityItems}
                </ul>
            </div>
        `;
    }

    return `
        <div class="popup-card">
            <div class="popup-header">
                <div class="popup-avatar">${day.emoji}</div>
                <div class="popup-user-info">
                    <div class="popup-username">travel_diary ✨</div>
                    <div class="popup-location">📍 ${day.city}</div>
                </div>
                <span class="popup-day-badge">Day ${day.day}</span>
            </div>
            ${imageHTML}
            <div class="popup-body">
                <div class="popup-actions">
                    <span class="popup-action" onclick="this.textContent = this.textContent === '🤍' ? '❤️' : '🤍'">🤍</span>
                    <span class="popup-action">💬</span>
                    <span class="popup-action">📤</span>
                    <span class="popup-action" style="margin-left:auto">🔖</span>
                </div>
                <div class="popup-description">
                    <strong>travel_diary</strong> ${day.description}
                </div>
                ${activitiesHTML}
                ${foodHTML}
                ${hotelHTML}
            </div>
        </div>
    `;
}

/**
 * Add all markers to the map
 */
function addAllMarkers() {
    clearMarkers();

    TRIP_DATA.forEach((day) => {
        const icon = createMarkerIcon(day);
        const marker = L.marker(day.coords, {
            icon: icon,
            title: `Day ${day.day}: ${day.city}`
        }).addTo(map);

        marker.bindPopup(createPopupContent(day), {
            maxWidth: 340,
            minWidth: 300,
            className: 'instagram-popup',
            closeButton: true,
            autoPan: false
        });

        marker.bindPopup(createPopupContent(day), {
            maxWidth: 340,
            minWidth: 300,
            className: 'instagram-popup',
            closeButton: true,
            autoPan: false
        });

        markers.push({ marker, day });
    });
}

/**
 * Add markers only for days up to a specific day number
 */
function addMarkersUpToDay(dayNumber) {
    clearMarkers();

    TRIP_DATA.forEach((day) => {
        if (day.day > dayNumber) return;

        const icon = createMarkerIcon(day);
        const marker = L.marker(day.coords, {
            icon: icon,
            title: `Day ${day.day}: ${day.city}`
        }).addTo(map);

        marker.bindPopup(createPopupContent(day), {
            maxWidth: 340,
            minWidth: 300,
            className: 'instagram-popup',
            closeButton: true,
            autoPan: false
        });

        marker.on('mouseover', function () {
            this.getElement().style.transform = 'scale(1.2)';
        });
        marker.on('mouseout', function () {
            this.getElement().style.transform = 'scale(1)';
        });

        markers.push({ marker, day });
    });
}

/**
 * Open a specific marker's popup
 */
function openMarkerPopup(dayNumber) {
    const found = markers.find(m => m.day.day === dayNumber);
    if (found) {
        found.marker.openPopup();
    }
}

/**
 * Clear all markers from map
 */
function clearMarkers() {
    markers.forEach(m => map.removeLayer(m.marker));
    markers = [];
}
