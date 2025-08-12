// 1. Import necessary modules
const express = require('express');
const cors = require('cors');
const data = require('./data.json'); // Import our curated data

// 2. Initialize the Express app
const app = express();
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Enable the server to parse JSON from request bodies

/**
 * Calculates the distance between two GPS coordinates in kilometers.
 * @param {number} lat1 Latitude of point 1
 * @param {number} lon1 Longitude of point 1
 * @param {number} lat2 Latitude of point 2
 * @param {number} lon2 Longitude of point 2
 * @returns {number} The distance in kilometers
 */
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Returns distance in km
}
// Add this new block to handle GET requests at the root URL
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to the AmdavadAI MCP Server!",
    status: "healthy",
    instructions: "To use this tool, send a POST request to the /api/query endpoint.",
    required_body: {
      lat: "your_latitude",
      lon: "your_longitude",
      type: "food (optional)"
    }
  });
});


// This line should already be in your code
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`AmdavadAI server is live on http://localhost:${PORT}`);
});

// // 3. Define the main API endpoint
// app.post('/api/query', (req, res) => {
//   // Get location and type from the request body
//   const { lat, lon, type } = req.body;

//   // Basic validation
//   if (lat === undefined || lon === undefined) {
//     return res.status(400).json({ error: 'Latitude and longitude are required.' });
//   }

//   // Process the data
//   const results = data
//     .filter(item => !type || item.type.toLowerCase() === type.toLowerCase()) // Filter by type if it's provided
//     .map(item => ({
//       ...item, // Keep all original item data
//       distance: getDistance(lat, lon, item.lat, item.lon) // Add a new 'distance' property
//     }))
//     .sort((a, b) => a.distance - b.distance) // Sort by the nearest places first
//     .slice(0, 10); // Return only the top 10 nearest results

//   // Send the results back as JSON
//   res.json(results);
// });

// // 4. Start the server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`AmdavadAI server is live on http://localhost:${PORT}`);
// });