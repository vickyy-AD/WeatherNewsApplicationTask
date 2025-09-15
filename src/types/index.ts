export type TemperatureUnit = 'metric' | 'imperial';

export interface WeatherForecastItem {
  date: string; // ISO string
  temperatureC: number; // Celsius
  condition: string;
}

export interface CurrentWeather {
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime_epoch: number;
    localtime: string;
  };
  current: {
    last_updated_epoch: number;
    last_updated: string;
    temp_c: number;
    temp_f: number;
    is_day: number;
    condition: {
      text: string;
      icon: string;
      code: number;
    };
    wind_mph: number;
    wind_kph: number;
    humidity: number;
    cloud: number;
    feelslike_c: number;
    feelslike_f: number;
    uv: number;
  };
}

export interface WeatherData {
  current: CurrentWeather;
  forecast5d: WeatherForecastItem[];
}

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source?: string;
}

export interface SettingsState {
  temperatureUnit: TemperatureUnit;
  preferredCategories: string[];
}



