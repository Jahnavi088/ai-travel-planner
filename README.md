# AI-Powered Travel Planner

Enter a destination, budget, and travel preferences — and let AI generate a personalized day-by-day itinerary, hotel recommendations, and a packing list.

**Tech stack:** React + Tailwind CSS · FastAPI + LangChain (OpenAI) · OpenWeatherMap · Google Maps Places API

---

## Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.11
- API keys for:
  - [OpenAI](https://platform.openai.com/api-keys)
  - [OpenWeatherMap](https://openweathermap.org/api)
  - [Google Maps Places](https://developers.google.com/maps/documentation/places/web-service/get-api-key)

---

## Setup

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file in `backend/`:

```
OPENAI_API_KEY=your-openai-api-key
OPENWEATHERMAP_API_KEY=your-openweathermap-api-key
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

Start the server:

```bash
uvicorn main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to the backend on port 8000.

---

## Usage

1. Open `http://localhost:5173`
2. Enter a destination, set your budget and trip length, pick preferences
3. Click **Generate Trip Plan**
4. Browse the results: weather forecast, day-by-day itinerary, hotel picks, and a checkable packing list

---

## Project Structure

```
├── backend/
│   ├── main.py              # FastAPI app & routes
│   ├── chains.py            # LangChain prompt chains
│   ├── services/
│   │   ├── weather.py       # OpenWeatherMap client
│   │   └── maps.py          # Google Maps Places client
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main app with tabs & API calls
│   │   ├── main.jsx         # Entry point
│   │   └── components/
│   │       ├── TripForm.jsx
│   │       ├── WeatherInfo.jsx
│   │       ├── Itinerary.jsx
│   │       ├── HotelSuggestions.jsx
│   │       └── PackingList.jsx
│   ├── index.html
│   └── vite.config.js
└── README.md
```
