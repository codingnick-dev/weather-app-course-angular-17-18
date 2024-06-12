import { Component } from '@angular/core';
import { WeatherCardHeaderComponent } from './weather-card-header/weather-card-header.component';
import { WeatherCardForecastComponent } from './weather-card-forecast/weather-card-forecast.component';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [WeatherCardHeaderComponent, WeatherCardForecastComponent],
  templateUrl: './weather-card.component.html',
  styleUrl: './weather-card.component.scss',
})
export class WeatherCardComponent {}
