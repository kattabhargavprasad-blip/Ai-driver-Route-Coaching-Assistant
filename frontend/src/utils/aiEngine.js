// Mock AI Route Generator — realistic, demo-ready responses
// Simulates Gemini API responses for route planning

const FUEL_STATIONS = {
  'Sedan': { consumption: 14, tank: 45 },
  'SUV': { consumption: 10, tank: 60 },
  'Tempo Traveller': { consumption: 7, tank: 80 },
};

const SAFETY_TIPS = [
  'Check tyre pressure before departing — optimal pressure improves fuel efficiency by 3%.',
  'Maintain a steady speed of 60-80 km/h on highways for best fuel economy.',
  'Use engine braking on downhill slopes to reduce brake wear.',
  'Take a 15-minute break every 2 hours to stay alert and refreshed.',
  'Keep emergency kit: first aid box, torch, jumper cables, and reflective triangle.',
  'Avoid harsh acceleration; gradual acceleration saves up to 20% fuel.',
  'Monitor tyre tread depth — replace tyres when tread drops below 1.6mm.',
  'Use cruise control on long stretches to maintain consistent speed.',
  'Carry water and snacks for long trips — dehydration affects driving focus.',
  'Always wear seatbelt and ensure all passengers are buckled up.',
];

const TRAFFIC_ALERTS = [
  'Heavy traffic expected near city centre between 8–10 AM and 5–8 PM.',
  'Road construction work reported on NH-48 near Toll Plaza 3 — expect 15 min delay.',
  'Light fog conditions possible in early morning — reduce speed and use fog lights.',
  'School zone ahead — speed limit 30 km/h during 8–9 AM and 3–4 PM.',
  'Smooth traffic flow on selected route. Enjoy the drive!',
  'Weekend traffic — expect moderate congestion near tourist spots.',
  'Accident reported 12 km ahead on main route. Using alternate highway.',
];

const WAYPOINTS = {
  default: [
    { name: 'Fuel Station — Indian Oil', type: 'fuel', distance: '~35 km from start', rating: 4.5 },
    { name: 'HP Petrol Pump', type: 'fuel', distance: '~80 km from start', rating: 4.2 },
  ],
  rest: [
    { name: 'Highway Dhaba & Rest Area', type: 'rest', distance: '~50 km from start', rating: 4.3 },
    { name: 'Green Valley Restaurant', type: 'rest', distance: '~110 km from start', rating: 4.6 },
  ],
};

const INDIAN_CITIES = {
  'chennai': [13.0827, 80.2707],
  'bengaluru': [12.9716, 77.5946],
  'bangalore': [12.9716, 77.5946],
  'mumbai': [19.0760, 72.8777],
  'bombay': [19.0760, 72.8777],
  'delhi': [28.6139, 77.2090],
  'new delhi': [28.6139, 77.2090],
  'hyderabad': [17.3850, 78.4867],
  'coimbatore': [11.0168, 76.9558],
  'madurai': [9.9252, 78.1198],
  'pune': [18.5204, 73.8567],
  'kolkata': [22.5726, 88.3639],
  'calcutta': [22.5726, 88.3639],
  'kochi': [9.9312, 76.2673],
  'cochin': [9.9312, 76.2673],
  'ahmedabad': [23.0225, 72.5714],
  'surat': [21.1702, 72.8311],
  'jaipur': [26.9124, 75.7873],
  'lucknow': [26.8467, 80.9462],
  'kanpur': [26.4499, 80.3319],
  'nagpur': [21.1458, 79.0882],
  'indore': [22.7196, 75.8577],
  'thane': [19.2183, 72.9781],
  'bhopal': [23.2599, 77.4126],
  'visakhapatnam': [17.6868, 83.2185],
  'vizag': [17.6868, 83.2185],
  'patna': [25.5941, 85.1376],
  'vadodara': [22.3072, 73.1812],
  'ghaziabad': [28.6692, 77.4538],
  'ludhiana': [30.9010, 75.8573],
  'agra': [27.1767, 78.0081],
  'nashik': [19.9975, 73.7898],
  'faridabad': [28.4089, 77.3178],
  'meerut': [28.9845, 77.7064],
  'rajkot': [22.3039, 70.8022],
  'varanasi': [25.3176, 82.9739],
  'srinagar': [34.0837, 74.7973],
  'aurangabad': [19.8762, 75.3433],
  'amritsar': [31.6340, 74.8723],
  'allahabad': [25.4358, 81.8463],
  'prayagraj': [25.4358, 81.8463],
  'ranchi': [23.3441, 85.3096],
  'jabalpur': [22.1760, 79.9500],
  'gwalior': [26.2183, 78.1828],
  'vijayawada': [16.5062, 80.6480],
  'jodhpur': [26.2389, 73.0243],
  'raipur': [21.2514, 81.6296],
  'kota': [25.1825, 75.8262],
  'guwahati': [26.1445, 91.7362],
  'mysore': [12.2958, 76.6394],
  'gurgaon': [28.4595, 77.0266],
  'noida': [28.5355, 77.3910],
  'shimla': [31.1048, 77.1734],
  'dehradun': [30.3165, 78.0322],
  'chandigarh': [30.7333, 76.7794],
  'goa': [15.2993, 74.1240],
  'panaji': [15.4909, 73.8278],
  'trivandrum': [8.5241, 76.9366],
  'thiruvananthapuram': [8.5241, 76.9366],
  'guntur': [16.3067, 80.4365],
  'warangal': [17.9784, 79.5941]
};

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function haversineDistance(coords1, coords2) {
  const [lat1, lon1] = coords1;
  const [lat2, lon2] = coords2;
  const R = 6371; // Radius of Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const INDIAN_STATES_FALLBACK = {
  'tamil nadu': [13.0827, 80.2707],      // Chennai
  'karnataka': [12.9716, 77.5946],       // Bengaluru
  'kerala': [8.5241, 76.9366],            // Thiruvananthapuram
  'andhra pradesh': [16.5062, 80.6480],  // Vijayawada
  'telangana': [17.3850, 78.4867],       // Hyderabad
  'maharashtra': [19.0760, 72.8777],     // Mumbai
  'goa': [15.4909, 73.8278],             // Panaji
  'gujarat': [23.0225, 72.5714],         // Ahmedabad
  'rajasthan': [26.9124, 75.7873],       // Jaipur
  'delhi': [28.6139, 77.2090],           // Delhi
  'ncr': [28.6139, 77.2090],             // Delhi
  'uttar pradesh': [26.8467, 80.9462],   // Lucknow
  'madhya pradesh': [23.2599, 77.4126],  // Bhopal
  'west bengal': [22.5726, 88.3639],     // Kolkata
  'bihar': [25.5941, 85.1376],           // Patna
  'jharkhand': [23.3441, 85.3096],       // Ranchi
  'odisha': [20.2961, 85.8245],          // Bhubaneswar
  'orissa': [20.2961, 85.8245],          // Bhubaneswar
  'chhattisgarh': [21.2514, 81.6296],    // Raipur
  'punjab': [30.7333, 76.7794],          // Chandigarh
  'haryana': [30.7333, 76.7794],         // Chandigarh
  'himachal pradesh': [31.1048, 77.1734],// Shimla
  'uttarakhand': [30.3165, 78.0322],     // Dehradun
  'jammu and kashmir': [34.0837, 74.7973],// Srinagar
  'jammu': [34.0837, 74.7973],           // Srinagar
  'kashmir': [34.0837, 74.7973],         // Srinagar
  'assam': [26.1445, 91.7362],           // Guwahati
  'pondicherry': [11.9416, 79.8083],     // Puducherry
  'puducherry': [11.9416, 79.8083]       // Puducherry
};

async function geocodeCity(cityName) {
  const normalized = cityName.toLowerCase().trim();
  
  // 1. Check local DB first for instant geocoding
  for (const [key, coords] of Object.entries(INDIAN_CITIES)) {
    if (normalized === key || normalized.includes(key) || key.includes(normalized)) {
      return coords;
    }
  }

  // Clean query and append country context
  let searchQuery = cityName;
  if (!normalized.includes('india')) {
    searchQuery = `${cityName}, India`;
  }

  // 2. Fetch from Nominatim if online
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=1&countrycodes=in`,
      {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json'
        }
      }
    );
    clearTimeout(timeoutId);
    if (response.ok) {
      const data = await response.json();
      if (data && data.length > 0) {
        return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
      }
    }
  } catch (err) {
    console.warn('Nominatim geocoding failed/timed out, checking state fallbacks:', err.message);
  }

  // 3. Fallback based on State names present in the query
  for (const [state, coords] of Object.entries(INDIAN_STATES_FALLBACK)) {
    if (normalized.includes(state)) {
      return [coords[0] + (Math.random() - 0.5) * 0.1, coords[1] + (Math.random() - 0.5) * 0.1];
    }
  }

  // Final fallback to random offset near Bengaluru
  return [12.9716 + (Math.random() - 0.5) * 4, 77.5946 + (Math.random() - 0.5) * 4];
}

async function getOSRMRoute(startCoords, endCoords) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const url = `https://router.project-osrm.org/route/v1/driving/${startCoords[1]},${startCoords[0]};${endCoords[1]},${endCoords[0]}?overview=full&geometries=geojson&alternatives=true`;
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!response.ok) throw new Error('OSRM non-200 response');
    return await response.json();
  } catch (err) {
    console.warn('OSRM routing fetch failed/timed out, using winding fallback:', err.message);
    return null;
  }
}

const STATE_FUEL_PRICES = {
  'tamil nadu': { petrol: 102.63, diesel: 94.24 },
  'karnataka': { petrol: 102.84, diesel: 94.85 },
  'kerala': { petrol: 105.92, diesel: 94.96 },
  'maharashtra': { petrol: 104.21, diesel: 92.15 },
  'telangana': { petrol: 107.41, diesel: 95.65 },
  'andhra pradesh': { petrol: 109.83, diesel: 97.46 },
  'delhi': { petrol: 94.72, diesel: 87.62 },
  'gujarat': { petrol: 96.43, diesel: 92.17 },
  'rajasthan': { petrol: 104.88, diesel: 90.36 },
  'west bengal': { petrol: 104.95, diesel: 91.76 },
  'default': { petrol: 101.50, diesel: 93.50 }
};

function calculateFuel(distanceKm, vehicleType, source = '') {
  const stats = FUEL_STATIONS[vehicleType] || FUEL_STATIONS['Sedan'];
  
  // Detect state from source string
  const normalizedSource = source.toLowerCase().trim();
  let selectedState = 'default';
  for (const state of Object.keys(STATE_FUEL_PRICES)) {
    if (normalizedSource.includes(state)) {
      selectedState = state;
      break;
    }
  }
  
  // Select fuel type based on vehicleType (Sedan: petrol, SUV/Tempo: diesel)
  const fuelType = (vehicleType === 'Sedan') ? 'petrol' : 'diesel';
  const costPerLitre = STATE_FUEL_PRICES[selectedState][fuelType];
  
  const liters = (distanceKm / stats.consumption).toFixed(1);
  const cost = (liters * costPerLitre).toFixed(0);
  
  // Range with a 15% safety buffer
  const rangeWithReserve = stats.consumption * stats.tank * 0.85;
  const stopsNeeded = Math.ceil(distanceKm / rangeWithReserve) - 1;
  
  return { 
    liters, 
    cost, 
    stopsNeeded: Math.max(0, stopsNeeded) 
  };
}

export async function generateAIRoute(formData) {
  const { source, destination, vehicleType, avoidTolls, needFuelStop, needRestStop } = formData;
  
  // Start geocoding and OSRM fetching
  const startCoords = await geocodeCity(source);
  const endCoords = await geocodeCity(destination);

  let distanceKm = 0;
  let travelMinutes = 0;
  let routeCoordinates = [];
  let roadSummary = avoidTolls ? 'State Highway (Toll-Free)' : 'National Highway NH-48';
  let altRoute1 = null;
  let altRoute2 = null;

  const osrmResult = await getOSRMRoute(startCoords, endCoords);
  if (osrmResult && osrmResult.routes && osrmResult.routes.length > 0) {
    const mainRouteData = osrmResult.routes[0];
    distanceKm = Math.round(mainRouteData.distance / 1000);
    travelMinutes = Math.round(mainRouteData.duration / 60);
    routeCoordinates = mainRouteData.geometry.coordinates.map(coord => [coord[1], coord[0]]);
    roadSummary = mainRouteData.legs?.[0]?.summary 
      ? `Via ${mainRouteData.legs[0].summary}` 
      : (avoidTolls ? 'State Highway (Toll-Free)' : 'National Highway Route');

    // Populate alternative routes from OSRM
    if (osrmResult.routes.length > 1) {
      const alt1 = osrmResult.routes[1];
      const alt1H = Math.floor((alt1.duration / 60) / 60);
      const alt1M = Math.round((alt1.duration / 60) % 60);
      altRoute1 = {
        name: 'Alternative Route 1',
        description: alt1.legs?.[0]?.summary ? `Via ${alt1.legs[0].summary}` : 'Secondary Highway',
        distance: `${Math.round(alt1.distance / 1000)} km`,
        eta: `${alt1H}h ${alt1M}m`,
        trafficLevel: 'Moderate',
        confidence: getRandomInt(82, 90),
      };
    }
    if (osrmResult.routes.length > 2) {
      const alt2 = osrmResult.routes[2];
      const alt2H = Math.floor((alt2.duration / 60) / 60);
      const alt2M = Math.round((alt2.duration / 60) % 60);
      altRoute2 = {
        name: 'Alternative Route 2',
        description: alt2.legs?.[0]?.summary ? `Via ${alt2.legs[0].summary}` : 'Alternate Highway corridor',
        distance: `${Math.round(alt2.distance / 1000)} km`,
        eta: `${alt2H}h ${alt2M}m`,
        trafficLevel: 'Heavy',
        confidence: getRandomInt(75, 84),
      };
    }
  } else {
    // FALLBACK: Haversine distance
    const straightDist = haversineDistance(startCoords, endCoords);
    distanceKm = Math.round(straightDist * 1.25);
    const avgSpeed = avoidTolls ? 55 : 75;
    travelMinutes = Math.round((distanceKm / avgSpeed) * 60);

    // Generate winding route coordinates
    const N = 40;
    const [lat1, lon1] = startCoords;
    const [lat2, lon2] = endCoords;
    const dLat = lat2 - lat1;
    const dLon = lon2 - lon1;
    const S = Math.sqrt(dLat * dLat + dLon * dLon);
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const lat = lat1 + t * dLat;
      const lon = lon1 + t * dLon;
      // offset calculation
      const offset = S * 0.12 * Math.sin(t * Math.PI) + S * 0.03 * Math.sin(t * Math.PI * 4);
      const pLat = lat + (S > 0 ? (offset * -dLon / S) : 0);
      const pLon = lon + (S > 0 ? (offset * dLat / S) : 0);
      routeCoordinates.push([pLat, pLon]);
    }
    roadSummary = avoidTolls ? 'State Highway (Toll-Free)' : 'National Highway NH-44';
  }

  const hours = Math.floor(travelMinutes / 60);
  const mins = travelMinutes % 60;

  // Add default alternatives if not populated
  if (!altRoute1) {
    altRoute1 = {
      name: 'Scenic Route',
      description: 'Via state highways — scenic views, moderate traffic',
      distance: `${distanceKm + getRandomInt(15, 30)} km`,
      eta: `${hours + 1}h ${getRandomInt(5, 25)}m`,
      trafficLevel: 'Light',
      confidence: getRandomInt(78, 88),
    };
  }
  if (!altRoute2) {
    altRoute2 = {
      name: 'Express Highway',
      description: avoidTolls ? 'Toll highway — faster but with tolls' : 'Alternate highway — slightly longer',
      distance: `${distanceKm + getRandomInt(5, 20)} km`,
      eta: `${hours}h ${getRandomInt(35, 55)}m`,
      trafficLevel: 'Moderate',
      confidence: getRandomInt(82, 92),
    };
  }

  const fuelData = calculateFuel(distanceKm, vehicleType, source);
  const fuelSaved = getRandomInt(8, 22);
  const timeSaved = getRandomInt(15, 45);

  const mainRoute = {
    name: 'AI Optimized Route',
    description: roadSummary,
    distance: `${distanceKm} km`,
    eta: `${hours}h ${mins}m`,
    trafficLevel: getRandomItem(['Light', 'Moderate', 'Heavy']),
    confidence: getRandomInt(88, 98),
  };

  const fuelStops = needFuelStop ? [
    { name: 'Indian Oil — Highway Fuel Station', distance: `${Math.round(distanceKm * 0.35)} km from start`, type: 'fuel', rating: 4.5, amenities: ['Restroom', 'Tyre Air', 'Water'] },
    ...(distanceKm > 200 ? [{ name: 'HPCL Petrol Pump & Café', distance: `${Math.round(distanceKm * 0.72)} km from start`, type: 'fuel', rating: 4.2, amenities: ['Restroom', 'Café', 'ATM'] }] : []),
  ] : [];

  const restStops = needRestStop ? [
    { name: 'Highway Rest Area & Dhaba', distance: `${Math.round(distanceKm * 0.45)} km from start`, type: 'rest', rating: 4.3, amenities: ['Meals', 'Restroom', 'Parking', 'AC Seating'] },
    ...(distanceKm > 250 ? [{ name: 'Green Valley Family Restaurant', distance: `${Math.round(distanceKm * 0.75)} km from start`, type: 'rest', rating: 4.7, amenities: ['Full Meals', 'Restroom', 'Parking', 'WiFi'] }] : []),
  ] : [];

  // Position stops on path coordinates
  const L_coords = routeCoordinates.length;
  if (L_coords > 0) {
    if (fuelStops.length > 0) {
      fuelStops[0].coords = routeCoordinates[Math.floor(L_coords * 0.35)];
      if (fuelStops.length > 1) {
        fuelStops[1].coords = routeCoordinates[Math.floor(L_coords * 0.72)];
      }
    }
    if (restStops.length > 0) {
      restStops[0].coords = routeCoordinates[Math.floor(L_coords * 0.45)];
      if (restStops.length > 1) {
        restStops[1].coords = routeCoordinates[Math.floor(L_coords * 0.75)];
      }
    }
  }

  const tollInfo = avoidTolls
    ? { saved: `₹${getRandomInt(80, 240)}`, count: 0, message: 'Toll-free route selected. Avoiding all toll plazas.' }
    : { cost: `₹${Math.round(distanceKm * 0.15 + getRandomInt(20, 60))}`, count: getRandomInt(2, 5), message: `${getRandomInt(2,5)} toll plazas on route. Carry FASTag for quick passage.` };

  const safetyTips = [
    getRandomItem(SAFETY_TIPS),
    getRandomItem(SAFETY_TIPS.filter((_, i) => i > 2)),
    getRandomItem(SAFETY_TIPS.filter((_, i) => i > 5)),
  ];

  const trafficAlerts = [
    getRandomItem(TRAFFIC_ALERTS),
    getRandomItem(TRAFFIC_ALERTS.filter((_, i) => i > 2)),
  ];

  const aiSuggestions = [
    `🌅 Best departure time: 6:00 AM – 7:30 AM to avoid peak traffic and reduce travel time by ~${timeSaved} minutes.`,
    `⛽ Estimated fuel cost: ₹${fuelData.cost} for ${fuelData.liters}L using your ${vehicleType}. Top up before departure for a stress-free journey.`,
    `🏁 You'll save approximately ₹${Math.round(fuelData.cost * (fuelSaved / 100))} compared to a non-optimized route — that's ${fuelSaved}% more fuel efficient!`,
    `🌡️ Weather outlook: Clear skies expected. Ideal driving conditions for ${source} → ${destination}.`,
    `📱 Download NHAI Fast Tag app for seamless toll payment if using NH corridors.`,
  ];

  return {
    id: `RT-${Date.now()}`,
    source,
    destination,
    vehicleType,
    avoidTolls,
    needFuelStop,
    needRestStop,
    generatedAt: new Date().toISOString(),
    mainRoute,
    alternativeRoutes: [altRoute1, altRoute2],
    fuel: {
      liters: fuelData.liters,
      cost: `₹${fuelData.cost}`,
      efficiency: `${FUEL_STATIONS[vehicleType]?.consumption || 14} km/L`,
      saved: `${fuelSaved}%`,
    },
    toll: tollInfo,
    fuelStops,
    restStops,
    safetyTips,
    trafficAlerts,
    aiSuggestions,
    mapData: {
      startCoords,
      endCoords,
      midCoords: [
        (startCoords[0] + endCoords[0]) / 2 + (Math.random() - 0.5),
        (startCoords[1] + endCoords[1]) / 2 + (Math.random() - 0.5),
      ],
      routeCoordinates,
    },
    stats: {
      distance: `${distanceKm} km`,
      duration: `${hours}h ${mins}m`,
      fuelCost: `₹${fuelData.cost}`,
      timeSaved: `${timeSaved} min`,
      fuelSaved: `${fuelSaved}%`,
      efficiencyScore: getRandomInt(78, 96),
    },
  };
}

export const MOCK_ANALYTICS = {
  totalRoutes: 847,
  avgFuelSaved: '18.4%',
  avgTimeSaved: '27 min',
  efficiencyScore: 89,
  trend: [
    { month: 'Jan', routes: 45, fuel: 12, time: 22 },
    { month: 'Feb', routes: 62, fuel: 14, time: 24 },
    { month: 'Mar', routes: 78, fuel: 16, time: 25 },
    { month: 'Apr', routes: 91, fuel: 17, time: 26 },
    { month: 'May', routes: 110, fuel: 19, time: 28 },
    { month: 'Jun', routes: 134, fuel: 21, time: 30 },
    { month: 'Jul', routes: 98, fuel: 18, time: 27 },
    { month: 'Aug', routes: 115, fuel: 20, time: 29 },
    { month: 'Sep', routes: 142, fuel: 22, time: 31 },
    { month: 'Oct', routes: 158, fuel: 23, time: 33 },
    { month: 'Nov', routes: 167, fuel: 24, time: 35 },
    { month: 'Dec', routes: 189, fuel: 25, time: 36 },
  ],
  vehicleUsage: [
    { name: 'Sedan', value: 45, color: '#2563EB' },
    { name: 'SUV', value: 35, color: '#06B6D4' },
    { name: 'Tempo Traveller', value: 20, color: '#10B981' },
  ],
  topRoutes: [
    { route: 'Chennai → Bengaluru', count: 142, fuel: '18%', time: '25 min' },
    { route: 'Mumbai → Pune', count: 98, fuel: '15%', time: '20 min' },
    { route: 'Delhi → Agra', count: 87, fuel: '22%', time: '30 min' },
    { route: 'Hyderabad → Vijayawada', count: 76, fuel: '19%', time: '28 min' },
    { route: 'Coimbatore → Madurai', count: 64, fuel: '16%', time: '22 min' },
  ],
};

export const AI_CHAT_RESPONSES = {
  greet: "Hello! I'm your AI Route Coaching Assistant for Manivtha Tours & Travels. Ask me about route planning, fuel tips, or travel advice! 🚗",
  fuel: "For best fuel efficiency: maintain 60-80 km/h on highways, keep tyre pressure optimal, avoid harsh braking, and use AC wisely. Your vehicle's mileage can improve by up to 25%!",
  route: "I can help optimize your route! Use the Route Planner to enter your source and destination. I'll factor in traffic, fuel stops, rest areas, and toll preferences to find the best path.",
  toll: "To avoid tolls, toggle 'Avoid Tolls' in the Route Planner. I'll calculate a state highway or alternate route that's toll-free, though it may add 15-30 minutes to your trip.",
  time: "The best time to travel is early morning (5-7 AM) or late evening (9-11 PM) to avoid peak traffic. This can save 20-40 minutes on a typical city-to-city route.",
  safety: "Key safety tips: take breaks every 2 hours, stay hydrated, check tyres before long trips, avoid driving drowsy, and always carry emergency contact numbers.",
  default: "Great question! I'm here to help with route optimization, fuel tips, and travel advice. Try asking about fuel efficiency, best travel times, or how to plan your route!",
};
