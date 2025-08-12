// --- CONFIGURATION ---
// IMPORTANT: Replace this with your live server URL after deploying!
//const SERVER_URL = 'http://localhost:3000/api/query'; 
const SERVER_URL = 'https://amdavadai-server.onrender.com/api/query'; 
// --- MAP INITIALIZATION ---
// Initialize the map and set its view to Ahmedabad's coordinates
const map = L.map('map').setView([23.0225, 72.5714], 12);

// Add the OpenStreetMap tile layer to the map
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Add a marker for the user's current location
const userMarker = L.marker([0,0]).addTo(map).bindPopup("Your Location");

// --- DOM ELEMENTS ---
const findFoodButton = document.getElementById('find-food-btn');

// --- EVENT LISTENERS ---
findFoodButton.addEventListener('click', () => {
    getLocationAndFetchData('food');
});

/**
 * Fetches data from our MCP server and displays it on the map.
 * @param {number} lat User's latitude
 * @param {number} lon User's longitude
 * @param {string} type The category to query (e.g., 'food')
 */
async function fetchAndDisplayData(lat, lon, type) {
    try {
        console.log(`Fetching ${type} near ${lat}, ${lon}...`);
        
        const response = await fetch(SERVER_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lat, lon, type })
        });

        if (!response.ok) {
            throw new Error(`Server responded with status: ${response.status}`);
        }

        const places = await response.json();
        console.log('Received places:', places);

        // Add a marker for each place returned by the server
        places.forEach(place => {
            L.marker([place.lat, place.lon])
                .addTo(map)
                .bindPopup(`<b>${place.name}</b><br>${place.description}`);
        });

    } catch (error) {
        console.error('Failed to fetch data:', error);
        alert('Could not fetch data from the server. See console for details.');
    }
}

/**
 * Gets the user's current location and then calls the fetch function.
 * @param {string} type The category to query
 */
function getLocationAndFetchData(type) {
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            // Update user's marker and map view
            userMarker.setLatLng([lat, lon]);
            map.setView([lat, lon], 14);

            // Call the function to fetch data from our server
            fetchAndDisplayData(lat, lon, type);
        },
        () => {
            alert("Unable to retrieve your location.");
        }
    );
}

// Initial prompt to the user
alert("Welcome to the AmdavadAI Demo! Click the 'Find Food Near Me' button to begin.");