# Interactive Weather App (API-Based)

A full-stack, responsive, and animated weather application that fetches real-time weather data. 
Built using React, TailwindCSS, Express.js, and OpenWeatherMap.

## Features

- **Real-Time Weather Data**: Displays accurate temperature, condition, humidity, and wind speed.
- **Dynamic UI**: Background gradients adapt beautifully based on the current weather condition (e.g. sunny, raining, snowing).
- **Search History**: Saves user's recent valid city searches locally.
- **Modern Design**: Utilizing TailwindCSS, Lucide-React for premium icons, glassmorphism, and smooth CSS animations.
- **Robust Backend**: Node & Express serve as a proxy to safely keep API keys out of the frontend and handle validation/error mapping.

## Tech Stack

- **Frontend**: React (Vite), TailwindCSS, Axios, Lucide-React
- **Backend**: Node.js, Express.js, dotenv, cors, axios

## Installation & Setup

1. **Clone or Download the repository**.
2. **Setup the built-in services**:
   You will need two terminals to run the backend and frontend simultaneously.

### Backend Setup

1. Navigate to the server folder: 
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create an API key from [OpenWeatherMap](https://openweathermap.org/api).
4. Update the `.env` file in the `server` directory with your real API key (replace `your_openweathermap_api_key_here`).
   ```env
   PORT=5000
   WEATHER_API_KEY=your_actual_api_key
   ```
5. Start the backend DEV server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open a new terminal and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Access the application in your browser (usually `http://localhost:5173`).

## Project Structure
- `/client`: Vite driven React frontend application
- `/server`: Node/Express backend that handles proxying external weather API requests safely.
