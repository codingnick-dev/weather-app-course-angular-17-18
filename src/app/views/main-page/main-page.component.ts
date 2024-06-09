import { Component } from '@angular/core';
import { MainHeaderComponent } from '../../shared/components/main-header/main-header.component';
import { LocationSearchComponent } from '../../shared/components/location-search/location-search.component';
import { WeatherCardComponent } from '../../shared/components/weather-card/weather-card.component';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [MainHeaderComponent, LocationSearchComponent, WeatherCardComponent],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss',
})
export class MainPageComponent {}
