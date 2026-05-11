import os
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel
from typing import List, Optional
import random

app = FastAPI()

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB setup
MONGO_URL = os.environ.get("MONGO_URL")
DB_NAME = os.environ.get("DB_NAME")
client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]
history_collection = db["search_history"]

class ForecastDay(BaseModel):
    day: str
    temp: int
    condition: str

class WeatherResponse(BaseModel):
    city: str
    temp: int
    condition: str
    humidity: int
    wind: int
    forecast: List[ForecastDay]

PREDEFINED_WEATHER = {
    "London": {
        "temp": 15,
        "condition": "Cloudy",
        "humidity": 72,
        "wind": 12,
        "forecast": [
            {"day": "Mon", "temp": 16, "condition": "Partly Cloudy"},
            {"day": "Tue", "temp": 14, "condition": "Rain"},
            {"day": "Wed", "temp": 15, "condition": "Cloudy"},
            {"day": "Thu", "temp": 17, "condition": "Sunny"},
            {"day": "Fri", "temp": 16, "condition": "Partly Cloudy"},
        ]
    },
    "New York": {
        "temp": 22,
        "condition": "Sunny",
        "humidity": 45,
        "wind": 8,
        "forecast": [
            {"day": "Mon", "temp": 23, "condition": "Sunny"},
            {"day": "Tue", "temp": 25, "condition": "Sunny"},
            {"day": "Wed", "temp": 21, "condition": "Partly Cloudy"},
            {"day": "Thu", "temp": 19, "condition": "Cloudy"},
            {"day": "Fri", "temp": 22, "condition": "Sunny"},
        ]
    },
    "Tokyo": {
        "temp": 19,
        "condition": "Rain",
        "humidity": 85,
        "wind": 15,
        "forecast": [
            {"day": "Mon", "temp": 18, "condition": "Rain"},
            {"day": "Tue", "temp": 20, "condition": "Cloudy"},
            {"day": "Wed", "temp": 22, "condition": "Sunny"},
            {"day": "Thu", "temp": 21, "condition": "Partly Cloudy"},
            {"day": "Fri", "temp": 19, "condition": "Rain"},
        ]
    }
}

@app.get("/")
async def health_check():
    return {"message": "Weather API is running"}

@app.get("/api/weather", response_model=WeatherResponse)
async def get_weather(city: str = Query(..., min_length=1)):
    normalized_city = city.strip().title()
    
    # Store search in history
    await history_collection.insert_one({"city": normalized_city, "timestamp": os.urandom(4).hex()}) # Simple timestamp simulation

    if normalized_city in PREDEFINED_WEATHER:
        data = PREDEFINED_WEATHER[normalized_city]
        return {**data, "city": normalized_city}
    
    # Generate random data for unknown cities
    conditions = ["Sunny", "Cloudy", "Rain", "Partly Cloudy"]
    days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
    
    return {
        "city": normalized_city,
        "temp": random.randint(10, 30),
        "condition": random.choice(conditions),
        "humidity": random.randint(30, 90),
        "wind": random.randint(5, 25),
        "forecast": [
            {"day": day, "temp": random.randint(10, 30), "condition": random.choice(conditions)}
            for day in days
        ]
    }
