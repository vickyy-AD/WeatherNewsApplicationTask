import axios from 'axios';
import Config from 'react-native-config';
import {CurrentWeather, WeatherForecastItem} from '../types';

const WEATHER_API_BASE = 'https://api.weatherapi.com/v1';

export async function fetchWeatherByCity(city: string): Promise<CurrentWeather> {
  const apiKey = "f5a9a92f163b44cfa0f181213241307";
  if (!apiKey) {
    throw new Error('Missing OPEN_WEATHER_MAP_API_KEY');
  }

  const response = await axios.get(`${WEATHER_API_BASE}/current.json`, {
    params: {
      key: apiKey,
      q: city,
    },
  });

  return response.data;
}

export async function fetchWeatherForecast(city: string): Promise<WeatherForecastItem[]> {
  const apiKey = "f5a9a92f163b44cfa0f181213241307";
  if (!apiKey) {
    throw new Error('Missing OPEN_WEATHER_MAP_API_KEY');
  }

  const response = await axios.get(`${WEATHER_API_BASE}/forecast.json`, {
    params: {
      key: apiKey,
      q: city,
      days: 5,
    },
  });

  return response.data.forecast.forecastday.map((day: any) => ({
    date: day.date,
    temperatureC: day.day.avgtemp_c,
    condition: day.day.condition.text,
  }));
}



