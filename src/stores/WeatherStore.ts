import {makeAutoObservable, runInAction} from 'mobx';
import {CurrentWeather, WeatherForecastItem, TemperatureUnit} from '../types';
import {fetchWeatherByCity, fetchWeatherForecast} from '../services/weatherService';

export class WeatherStore {
  currentWeather: CurrentWeather | null = null;
  forecast: WeatherForecastItem[] = [];
  loading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async loadByCity(city: string = 'London') {
    this.loading = true;
    this.error = null;
    try {
      // Load current weather first, then forecast separately to avoid blocking
      const current = await fetchWeatherByCity(city);
      runInAction(() => {
        this.currentWeather = current;
        this.loading = false;
      });
      
      // Load forecast in background
      try {
        const forecast = await fetchWeatherForecast(city);
        runInAction(() => {
          this.forecast = forecast;
        });
      } catch (forecastError) {
        console.log('Forecast failed, but current weather loaded:', forecastError);
      }
    } catch (e: any) {
      runInAction(() => {
        this.error = e?.message ?? 'Failed to load weather';
        this.loading = false;
      });
    }
  }

  getCurrentTemperature(unit: TemperatureUnit): number | null {
    if (!this.currentWeather) return null;
    const tempC = this.currentWeather.current.temp_c;
    return unit === 'metric' ? tempC : tempC * 9/5 + 32;
  }

  getCurrentCondition(): string | null {
    return this.currentWeather?.current.condition.text || null;
  }

  getCityName(): string | null {
    return this.currentWeather?.location.name || null;
  }
}

export const weatherStore = new WeatherStore();


