import { Component, computed, inject, input, output } from '@angular/core';
import { WeatherCardHeaderComponent } from './weather-card-header/weather-card-header.component';
import { WeatherCardForecastComponent } from './weather-card-forecast/weather-card-forecast.component';
import { ForecastWeatherViewData } from '../../models/forecast-weather-view-data.interface';
import { WeatherLocation } from '../../models/weather-location.interface';
import { WeatherDataService } from '../../services/data/weather-data.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [
    WeatherCardHeaderComponent,
    WeatherCardForecastComponent,
    MatIconModule,
  ],
  templateUrl: './weather-card.component.html',
  styleUrl: './weather-card.component.scss',
})
export class WeatherCardComponent {
  public loadWeekForecast = output<string>();
  public deleteForecast = output<string>();
  public weatherKey = input.required<string>();

  private _weatherDataService = inject(WeatherDataService);

  weatherData = computed(() => {
    return this._weatherDataService.getForecastDataForLocation(
      this.weatherKey()
    );
  });

  weatherFutureForecast = computed(() => {
    return this.weatherData()?.weatherData?.slice(1) ?? [];
  });

  addFutureForecast() {
    this.loadWeekForecast.emit(this.weatherKey());
  }

  removeForecast() {
    this.deleteForecast.emit(this.weatherKey());
  }
}
