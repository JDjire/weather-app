const express = require('express');
const cors = require('cors');
require('dotenv').config();

const weatherRoute = require('./routes/weather');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/weather', weatherRoute);

// Base route for health check
app.get('/', (req, res) => {
  res.send('Weather App Backend is Running');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Server Error' });
});

// Conditionally listen if not in a serverless environment (like Vercel production)
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export the Express API for Vercel Serverless
module.exports = app;
