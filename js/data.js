/* ============================================
   data.js — Trip Data: 14 days of travel (V5)
   Departing from Milano (MXP), returning to Milano (MXP).
   Includes Ultra-Luxury Hotels, Packed Activities with Prices,
   and Budget Management.
   ============================================ */

const BUDGET_INIZIALE = 250000; // €250.000 budget per un tour ultra-luxury

const STATES_VISITED = [
    { name: "California", emoji: "🌴" },
    { name: "Texas", emoji: "🤠" },
    { name: "Maryland", emoji: "🦀" },
    { name: "DC", emoji: "🏛️" },
    { name: "New York", emoji: "🏙️" },
    { name: "Alaska", emoji: "🏔️" },
    { name: "Washington State", emoji: "🌲" }
];

const TRIP_DATA = [
    {
        day: 1,
        city: "Milano → Los Angeles",
        coords: [45.4642, 9.1900],
        activity: "✈️ Volo Milano Malpensa → LAX",
        emoji: "🛫",
        photo: null,
        description: "Benvenuti a bordo! Partenza da Milano Malpensa per il sogno americano. Business Class, menu stellato e massimo relax sopra l'Atlantico. Destinazione: Città degli Angeli! ✈️🇮🇹🇺🇸",
        activities: [
            { text: "🛫 Check-in prioritario a Milano Malpensa", photo: null, price: 0 },
            { text: "🥂 Relax nella Lounge Monteverdi MXP", photo: null, price: 0 },
            { text: "🎬 Volo diretto per Los Angeles (12h 30min)", photo: null, price: 4450 },
            { text: "🚁 Trasferimento privato in elicottero dall'aeroporto", photo: null, price: 850 }
        ],
        hotel: { name: "The Beverly Hills Hotel", cost: "€2.100 / notte", price: 2100, emoji: "🏩" },
        foodDescription: null,
        isTransit: true
    },
    {
        day: 2,
        city: "Los Angeles",
        coords: [34.1016, -118.3267],
        activity: "⭐ Hollywood, Griffith & Rodeo Drive",
        emoji: "🌟",
        photo: "img/Selfie_Walk_of_Fame.png",
        description: "Primo giorno a LA! Dalla Walk of Fame al Griffith Observatory, shopping su Rodeo Drive e cena da In-N-Out. Una giornata PIENA di vibes californiane! 🌴✨",
        activities: [
            { text: "⭐ Passeggiata sulla Hollywood Walk of Fame", photo: "img/Selfie_Walk_of_Fame.png", price: 0 },
            { text: "📸 Selfie con la scritta HOLLYWOOD", photo: "img/Panorama_dal_Griffith.png", price: 0 },
            { text: "🔭 Vista panoramica dall'osservatorio", photo: "img/Panorama_dal_Griffith.png", price: 25 },
            { text: "🛍️ Shopping di lusso su Rodeo Drive", photo: "img/Shopping_Rodeo_Drive.png", price: 4500 },
            { text: "🍔 Cena da In-N-Out Burger", photo: null, price: 15 }
        ],
        hotel: { name: "The Beverly Hills Hotel", cost: "€2.100 / notte", price: 2100, emoji: "🏩" },
        foodDescription: "🍔 In-N-Out Double-Double · 🍟 Animal Style Fries · 🥤 Milkshake alla vaniglia — Il burger più amato della California, segreto del menu incluso!",
        isTransit: false,
        foodPrice: 25
    },
    {
        day: 3,
        city: "Los Angeles",
        coords: [34.0095, -118.4970],
        activity: "🏖️ Santa Monica, Venice Beach & Malibu",
        emoji: "🌊",
        photo: "img/santa_monica.png",
        description: "Giornata ocean side! Dal molo di Santa Monica a Venice Beach, poi il Getty Museum e tramonto epico a Malibu. LA è pazzesca! 🌊🌅",
        activities: [
            { text: "🎡 Santa Monica Pier — giostre e giochi", photo: "img/santa_monica.png", price: 50 },
            { text: "🏄 Venice Beach — skatepark e murales", photo: "img/santa_monica.png", price: 0 },
            { text: "💪 Muscle Beach — palestra all'aperto", photo: "img/santa_monica.png", price: 0 },
            { text: "🏛️ Getty Museum — arte e architettura", photo: null, price: 0 },
            { text: "🌅 Tramonto spettacolare a Malibu", photo: "img/Tramonto_a_Malibu.png", price: 0 }
        ],
        hotel: { name: "Nobu Ryokan Malibu", cost: "€3.500 / notte", price: 3500, emoji: "🏮" },
        foodDescription: "🥑 Açaí Bowl con frutti tropicali · 🌮 Fish Tacos a Venice Beach · 🍦 Gelato artigianale sul molo — Healthy vibes californiane!",
        isTransit: false,
        foodPrice: 120
    },
    {
        day: 4,
        city: "Austin, Texas",
        coords: [30.2672, -97.7431],
        activity: "🤠 BBQ, 6th Street & Live Music",
        emoji: "🤠",
        photo: "img/BBQ_da_Franklin_Texas.png",
        description: "Welcome to Texas! Il miglior BBQ del pianeta da Franklin, live music su 6th Street, pipistrelli al Congress Bridge e Capitol Building. Yeehaw! 🤠🔥",
        activities: [
            { text: "🍖 BBQ leggendario da Franklin", photo: "img/BBQ_da_Franklin_Texas.png", price: 85 },
            { text: "🏛️ Texas State Capitol", photo: null, price: 0 },
            { text: "🦇 Congress Bridge al tramonto", photo: null, price: 0 },
            { text: "🎸 6th Street — Live Music Pub Crawl", photo: null, price: 120 },
            { text: "🍺 Birra artigianale locale a Rainey Street", photo: null, price: 45 }
        ],
        hotel: { name: "Commodore Perry Estate", cost: "€1.200 / notte", price: 1200, emoji: "🥀" },
        foodDescription: "🥩 Brisket affumicato 14h da Franklin · 🍖 Ribs glazed al miele · 🌽 Cornbread burro e miele · 🍺 Lone Star Beer — Il BBQ texano è una RELIGIONE!",
        isTransit: false,
        foodPrice: 65
    },
    {
        day: 5,
        city: "Houston, Texas",
        coords: [29.5519, -95.0981],
        activity: "🚀 NASA, Tex-Mex & Houston by Night",
        emoji: "🛸",
        photo: "img/NASA_Space_Center.png",
        description: "Houston, we have a problem… di scegliere cosa fare! NASA Space Center, Tex-Mex incredibile, Museum District e skyline di notte. Texas = 💯",
        activities: [
            { text: "🚀 NASA Johnson Space Center", photo: "img/NASA_Space_Center.png", price: 45 },
            { text: "🛸 Space Shuttle Independence", photo: "img/NASA_Space_Center.png", price: 0 },
            { text: "🪨 Toccare una vera roccia lunare", photo: null, price: 0 },
            { text: "🌮 Pranzo Tex-Mex nel Montrose", photo: null, price: 40 },
            { text: "🎨 Houston Museum of Fine Arts", photo: null, price: 25 },
            { text: "🌃 Skyline dal rooftop bar", photo: null, price: 60 }
        ],
        hotel: { name: "Four Seasons Hotel Houston", cost: "€950 / notte", price: 950, emoji: "🏢" },
        foodDescription: "🌮 Tacos al Pastor · 🧀 Queso Fundido · 🥑 Guacamole fresco · 🍹 Frozen Margarita — Tex-Mex che ti cambia la vita!",
        isTransit: false,
        foodPrice: 75
    },
    {
        day: 6,
        city: "Washington DC",
        coords: [38.8977, -77.0365],
        activity: "🏛️ Casa Bianca, Capitol Hill & Smithsonian",
        emoji: "🇺🇸",
        photo: "img/White_House_DC.png",
        description: "Nella capitale degli USA! Casa Bianca, Capitol Hill, Smithsonian e Georgetown. Politica, storia e cultura a ogni angolo! 🏛️🇺🇸",
        activities: [
            { text: "🏛️ Casa Bianca — foto esterna", photo: "img/White_House_DC.png", price: 0 },
            { text: "🏛️ Capitol Hill — visita guidata", photo: null, price: 0 },
            { text: "🦕 Smithsonian Natural History Museum", photo: null, price: 0 },
            { text: "✈️ Smithsonian Air & Space Museum", photo: null, price: 0 },
            { text: "🍽️ Georgetown Shopping & Dinner", photo: null, price: 300 },
            { text: "🌸 Passeggiata Tidal Basin", photo: null, price: 0 }
        ],
        hotel: { name: "The Hay-Adams", cost: "€1.400 / notte", price: 1400, emoji: "🏛️" },
        foodDescription: "🦀 Crab Cakes · 🥧 Cherry Pie · 🍸 Cocktail a Georgetown — Sapori della capitale!",
        isTransit: false,
        isWhiteHouse: true,
        foodPrice: 110
    },
    {
        day: 7,
        city: "Washington DC",
        coords: [38.8893, -77.0502],
        activity: "🗽 Lincoln Memorial & Monumenti di Notte",
        emoji: "🏛️",
        photo: "img/Lincoln_Memorial.png",
        description: "Secondo giorno a DC! Lincoln Memorial all'alba, Arlington Cemetery, Library of Congress e tour notturno dei monumenti illuminati. EPICO. 🌃🏛️",
        activities: [
            { text: "🌅 Lincoln Memorial all'alba", photo: "img/Lincoln_Memorial.png", price: 0 },
            { text: "🪖 Arlington National Cemetery", photo: "img/Lincoln_Memorial.png", price: 0 },
            { text: "📚 Library of Congress", photo: null, price: 0 },
            { text: "🏛️ National Archives", photo: "img/White_House_DC.png", price: 0 },
            { text: "🌃 Tour notturno dei monumenti illuminati", photo: "img/Lincoln_Memorial.png", price: 75 },
            { text: "🍕 Late night pizza in Adams Morgan", photo: "img/texmex_food.png", price: 30 }
        ],
        hotel: { name: "The Hay-Adams", cost: "€1.400 / notte", price: 1400, emoji: "🏛️" },
        foodDescription: null,
        isTransit: false,
        foodPrice: 0
    },
    {
        day: 8,
        city: "New York City",
        coords: [40.7580, -73.9855],
        activity: "🌃 Times Square, Central Park & Broadway",
        emoji: "🗽",
        photo: "img/Times_Square_Night.png",
        description: "Welcome to the BIG APPLE! 🍎 Times Square è un'esplosione di luci, Central Park è un'oasi verde e Broadway è pura magia. NYC non dorme mai! 🌃✨",
        activities: [
            { text: "🌃 Times Square — neon e folla", photo: "img/Times_Square_Night.png", price: 0 },
            { text: "🌳 Central Park — barca a remi", photo: null, price: 20 },
            { text: "🎸 Top of the Rock — vista 360°", photo: null, price: 45 },
            { text: "🎭 Spettacolo a Broadway", photo: "img/Broadway_Show.png", price: 350 },
            { text: "🍕 Pizza slice on the go", photo: null, price: 5 },
            { text: "🕯️ Grand Central Terminal", photo: "img/Times_Square_Night.png", price: 0 }
        ],
        hotel: { name: "The Plaza Hotel - Royal Suite", cost: "€15.000 / notte", price: 15000, emoji: "👑" },
        foodDescription: "🍕 NY Pizza Slice da Joe's · 🌭 Hot Dog dal carretto · 🥯 Pretzel gigante — Lo street food che ha reso NYC famosa nel mondo!",
        isTransit: false,
        foodPrice: 40
    },
    {
        day: 9,
        city: "New York City",
        coords: [40.6892, -74.0445],
        activity: "🗽 Statua della Libertà & Brooklyn",
        emoji: "🌉",
        photo: "img/Statua_della_Liberta.png",
        description: "Lady Liberty dal vivo! 🗽 Ferry, Brooklyn Bridge al tramonto, DUMBO con vista skyline, shopping a SoHo e cena a Chinatown. NYC in versione FULL! 🌉🔥",
        activities: [
            { text: "🗽 Statua della Libertà & Ellis Island", photo: "img/Statua_della_Liberta.png", price: 35 },
            { text: "🌉 Camminata sul Brooklyn Bridge", photo: null, price: 0 },
            { text: "📸 DUMBO — foto iconica", photo: null, price: 0 },
            { text: "🛍️ Shopping Fifth Avenue & SoHo", photo: null, price: 2500 },
            { text: "🏮 Chinatown — mercati e templi", photo: null, price: 0 },
            { text: "🥟 Cena a Chinatown da Nom Wah", photo: null, price: 80 }
        ],
        hotel: { name: "Aman New York", cost: "€4.500 / notte", price: 4500, emoji: "🧘" },
        foodDescription: "🥟 Dumplings fritti a Chinatown · 🍜 Ramen nel Lower East Side · 🧁 Cupcake da Magnolia Bakery — Un giro del mondo in un quartiere!",
        isTransit: false,
        foodPrice: 60
    },
    {
        day: 10,
        city: "New York City",
        coords: [40.7484, -73.9857],
        activity: "🛍️ 5th Ave, MoMA & Empire State",
        emoji: "🏙️",
        photo: "img/Times_Square_Night.png",
        description: "Ultimo giorno a NYC! Shopping sulla 5th Avenue, arte al MoMA, tramonto dall'Empire State Building e cena in Little Italy. Che città INCREDIBILE! 🏙️💫",
        activities: [
            { text: "🛍️ Tiffany & Saks Shopping", photo: null, price: 5000 },
            { text: "🎨 MoMA Art Museum", photo: null, price: 25 },
            { text: "🌆 Empire State Building Sunset", photo: null, price: 65 },
            { text: "🍝 Cena in Little Italy", photo: null, price: 120 },
            { text: "🍸 Cocktail su un rooftop bar", photo: "img/Times_Square_Night.png", price: 80 },
            { text: "🚠 High Line Walk", photo: null, price: 0 },
            { text: "🌃 Last night yellow taxi ride", photo: "img/Times_Square_Night.png", price: 35 }
        ],
        hotel: { name: "Baccarat Hotel New York", cost: "€3.200 / notte", price: 3200, emoji: "💎" },
        foodDescription: "🍝 Pasta alla vodka a Little Italy · 🍰 Cannoli da Ferrara · 🍸 Manhattan cocktail su un rooftop — La dolce vita versione NYC!",
        isTransit: false,
        foodPrice: 90
    },
    {
        day: 11,
        city: "Alaska — Denali",
        coords: [63.1148, -151.1926],
        activity: "🏔️ Denali National Park & Ghiacciai",
        emoji: "🏔️",
        photo: "img/Grizzly_in_Alaska.png",
        description: "Dall'asfalto di NYC alla natura selvaggia dell'Alaska! 🏔️ Denali National Park, ghiacciai millenari, orsi grizzly e il Monte Denali — la cima più alta del Nord America!",
        activities: [
            { text: "🏔️ Denali National Park Safari", photo: "img/Grizzly_in_Alaska.png", price: 150 },
            { text: "🧊 Trekking su ghiacciaio", photo: null, price: 280 },
            { text: "🚁 Volo panoramico in elicottero", photo: "img/Grizzly_in_Alaska.png", price: 750 },
            { text: "🐻 Avvistamento Orsi Grizzly", photo: "img/Grizzly_in_Alaska.png", price: 0 },
            { text: "🌲 Cena privata nel lodge", photo: "img/King_Crab_Feast.png", price: 200 },
            { text: "🌌 Stelle artiche", photo: "img/Aurora_Boreale.png", price: 0 }
        ],
        hotel: { name: "Sheldon Chalet (Denali Glacier)", cost: "€35.000 / notte", price: 35000, emoji: "🏔️" },
        foodDescription: "🍖 Elk Burger · 🐟 Salmone selvaggio alla griglia · 🫐 Berry Cobbler con frutti di bosco locali — Sapori della wilderness alaskana!",
        isTransit: false,
        isAlaska: true,
        foodPrice: 0
    },
    {
        day: 12,
        city: "Alaska — Avventure",
        coords: [64.8378, -147.7164],
        activity: "🐕 Dog Sledding, Hot Springs & Aurora",
        emoji: "🐕",
        photo: "img/Slitta_con_Husky.png",
        description: "Giornata di avventure ESTREME! 🐕 Slitta con gli husky nella neve, pesca nel ghiaccio, hot springs fumanti e… AURORA BOREALE! Il momento più magico del viaggio! 🌌✨",
        activities: [
            { text: "🐕 Dog sledding con Husky", photo: "img/Slitta_con_Husky.png", price: 350 },
            { text: "🎣 Ice fishing — pesca nel ghiaccio", photo: null, price: 120 },
            { text: "♨️ Chena Hot Springs", photo: null, price: 65 },
            { text: "🌌 Tour Aurora Boreale", photo: "img/Aurora_Boreale.png", price: 250 },
            { text: "🧊 Museo del Ghiaccio & Cocktail", photo: null, price: 45 },
            { text: "📸 Pro Aurora Photography Session", photo: "img/Aurora_Boreale.png", price: 150 }
        ],
        hotel: { name: "Borealis Basecamp (Igloo)", cost: "€1.800 / notte", price: 1800, emoji: "🌌" },
        foodDescription: "🦀 Alaskan King Crab fresco · 🍲 Chowder di pesce fumante · ☕ Cioccolata calda con marshmallow — Perfetto dopo un giorno al freddo!",
        isTransit: false,
        isAlaska: true,
        triggerSnow: true,
        foodPrice: 180
    },
    {
        day: 13,
        city: "Anchorage, Alaska",
        coords: [61.2181, -149.9003],
        activity: "🏙️ Anchorage Tour & Ultimo Shopping",
        emoji: "🦌",
        photo: "img/Grizzly_in_Alaska.png",
        description: "Ultimo giorno in Alaska! Tour di Anchorage, mercato del pesce, ultimo shopping di souvenir, seafood feast finale e preparazione per il volo di ritorno. 🦌🏔️",
        activities: [
            { text: "🏙️ Anchorage Downtown Tour", photo: "img/anchorage.png", price: 0 },
            { text: "🐟 Alaska Railroad — Scenic Tour", photo: "img/Grizzly_in_Alaska.png", price: 180 },
            { text: "🌊 Coastal Trail Walk", photo: "img/anchorage.png", price: 0 },
            { text: "🦌 Wildlife Conservation Center", photo: "img/Grizzly_in_Alaska.png", price: 35 },
            { text: "🦀 Cena finale: King Crab Feast", photo: "img/King_Crab_Feast.png", price: 250 },
            { text: "🛍️ Shopping Souvenir Nativi", photo: "img/anchorage.png", price: 600 }
        ],
        hotel: { name: "Hotel Captain Cook (Penthouse)", cost: "€1.400 / notte", price: 1400, emoji: "⚓" },
        foodDescription: "🦀 King Crab Legs · 🐟 Salmone sockeye affumicato · 🍞 Sourdough bread con burro · 🫐 Wild Berry jam — L'ultimo banchetto alaskano!",
        isTransit: false,
        isAlaska: true,
        foodPrice: 150
    },
    {
        day: 14,
        city: "Anchorage → Milano",
        coords: [45.4642, 9.1900],
        activity: "✈️ Volo di Ritorno Alaska → Milano",
        emoji: "🏡",
        photo: null,
        description: "Si torna a casa! ✈️ Volo Anchorage → Seattle → Milano Malpensa. 14 giorni incredibili: dai grattacieli di NYC ai ghiacciai dell'Alaska, con il lusso dei migliori hotel del mondo. See you soon, America! 🇮🇹❤️",
        activities: [
            { text: "☕ Ultima colazione alaskana", photo: "img/King_Crab_Feast.png", price: 30 },
            { text: "🛫 Trasferimento Aeroporto private car", photo: "img/anchorage.png", price: 120 },
            { text: "✈️ Volo di ritorno (Lounge inclusa)", photo: null, price: 3800 },
            { text: "🏡 Atterraggio a Milano — Home Sweet Home", photo: null, price: 0 }
        ],
        hotel: { name: "Casa Dolce Casa", cost: "Inestimabile", price: 0, emoji: "🏡" },
        foodDescription: "🥞 Pancakes con sciroppo d'acero · ☕ Last American Coffee · 🫐 Blueberry muffin — Ultima colazione americana!",
        isTransit: true,
        foodPrice: 0
    }
];

// Flight details for the intro section
const FLIGHT_DETAILS = {
    departure: "Milano Malpensa (MXP)",
    arrival: "Los Angeles (LAX)",
    airline: "La Compagnie (All-Business Class)",
    aircraft: "Airbus A321neo LR",
    flightNumber: "LA 101",
    duration: "12h 30min",
    distance: "9.700 km",
    classType: "Business Class 100% (solo 76 posti)",
    price: "€4.450",
    priceEconomy: "n/a (Aereo solo Business)",
    departure_time: "11:20",
    arrival_time: "14:50 (ora locale)",
    meals: "Catering stellato francese",
    baggage: "3 bagagli da stiva da 32kg",
    entertainment: "Tablet 15\" + Wi-Fi illimitato",
    seat: "Letto a 180° con massaggio",
    lounge: "Lounge Monteverdi (Milan) & VIP LAX"
};

// Route coordinates for the animated polyline
const ROUTE_COORDS = [
    [45.4642, 9.1900],     // Milano (Inizio)
    [47.0, 5.0],           // Europe
    [50.0, -10.0],         // North Atlantic
    [45.0, -30.0],         // Mid-Atlantic
    [40.0, -50.0],         // Atlantic
    [37.0, -75.0],         // East Coast approach
    [34.0522, -118.2437],  // Los Angeles
    [34.1016, -118.3267],  // Hollywood
    [34.0095, -118.4970],  // Santa Monica
    [32.5, -110.0],        // Arizona transition
    [30.2672, -97.7431],   // Austin, TX
    [29.5519, -95.0981],   // Houston, TX
    [32.0, -90.0],         // Mississippi
    [35.0, -82.0],         // Carolinas
    [38.8977, -77.0365],   // Washington DC
    [38.8893, -77.0502],   // Lincoln Memorial
    [39.5, -75.5],         // Delaware
    [40.7580, -73.9855],   // Times Square NYC
    [40.6892, -74.0445],   // Statue of Liberty
    [40.7484, -73.9857],   // Empire State
    [43.0, -76.0],         // Upstate NY
    [47.0, -90.0],         // Great Lakes
    [52.0, -110.0],        // Canadian Prairies
    [58.0, -135.0],        // Yukon approach
    [63.1148, -151.1926],  // Denali
    [64.8378, -147.7164],  // Fairbanks
    [61.2181, -149.9003],  // Anchorage
    [61.1743, -149.9964],  // Anchorage Airport
    [55.0, -50.0],         // North Atlantic return
    [50.0, -5.0],          // Europe return
    [45.4642, 9.1900]      // Milano (Fine)
];
