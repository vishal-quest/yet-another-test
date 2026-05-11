import { API_URL } from './config';

export const getWeatherData = async (city: string) => {
  const response = await fetch(`${API_URL}/api/weather?city=${encodeURIComponent(city)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch weather data');
  }
  return response.json();
};
