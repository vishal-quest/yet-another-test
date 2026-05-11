# Weather App Implementation Contract

## API Contracts

### GET /api/weather?city={city_name}
Retrieve current weather and forecast for a specific city.

**Response Body:**
```json
{
  "city": "London",
  "temp": 15,
  "condition": "Cloudy",
  "humidity": 72,
  "wind": 12,
  "forecast": [
    { "day": "Mon", "temp": 16, "condition": "Partly Cloudy" },
    { "day": "Tue", "temp": 14, "condition": "Rain" },
    { "day": "Wed", "temp": 15, "condition": "Cloudy" },
    { "day": "Thu", "temp": 17, "condition": "Sunny" },
    { "day": "Fri", "temp": 16, "condition": "Partly Cloudy" }
  ]
}
```

## Data Mocking (to be replaced)
- `MOCK_WEATHER_DATA` in `frontend/src/mock.ts` will be replaced by API calls.
- The random generator in `getWeatherData` will be moved to the backend logic (or integrated with a real weather API if requested, otherwise simulated in backend).

## Backend Implementation
- **Route**: `/api/weather` in `server.py`
- **Logic**: 
  - Accept `city` query parameter.
  - Return predefined data for London/New York/Tokyo.
  - Return randomized realistic data for other cities.
  - Store search history in MongoDB (optional but good for a full-stack feel).

## Frontend & Backend Integration
- Replace `getWeatherData` in `frontend/src/mock.ts` with a `fetch` call to `${API_URL}/api/weather`.
- Use the `API_URL` from `@/config`.
