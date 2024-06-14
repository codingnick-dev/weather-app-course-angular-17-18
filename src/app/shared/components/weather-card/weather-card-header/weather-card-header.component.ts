import { Component, computed, input } from '@angular/core';
import { ForecastWeatherViewData } from '../../../models/forecast-weather-view-data.interface';
import { WeatherLocation } from '../../../models/weather-location.interface';

@Component({
  selector: 'app-weather-card-header',
  standalone: true,
  imports: [],
  templateUrl: './weather-card-header.component.html',
  styleUrl: './weather-card-header.component.scss',
})
export class WeatherCardHeaderComponent {
  weatherToday = input.required<ForecastWeatherViewData>();
  location = input.required<WeatherLocation>();

  weatherIcon = computed(() => {
    return `http://openweathermap.org/img/wn/${
      this.weatherToday().weather.icon
    }@2x.png`;
  });

  viewWeatherData = computed(() => {
    const weatherForcast = this.weatherToday();
    return {
      temperature: Math.round((weatherForcast.temp - 273) * 100) / 100 + ' °',
      weatherType: weatherForcast.weather.description,
      humidity: weatherForcast.humidity + '%',
      wind: weatherForcast.wind_speed + ' m/sec',
    };
  });
}
