import { Component, Signal, inject, signal } from '@angular/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AsyncPipe } from '@angular/common';
import { NinjaDTOCity } from '../../models/api/ninja/ninja-dto-city.interface';
import { WeatherDataService } from '../../services/data/weather-data.service';
import { WeatherDataApiService } from '../../services/api/weather-data-api.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, filter, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-location-search',
  standalone: true,
  imports: [
    MatAutocompleteModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    AsyncPipe,
  ],
  templateUrl: './location-search.component.html',
  styleUrl: './location-search.component.scss',
})
export class LocationSearchComponent {
  private _openWeatherApiService = inject(WeatherDataApiService);
  private _weatherDataServicer = inject(WeatherDataService);

  weatherLocationControl = new FormControl('');
  filteredLocationOptions!: Signal<NinjaDTOCity[]>;

  selectedCity = signal<NinjaDTOCity | undefined>(undefined);

  constructor() {
    this.filteredLocationOptions = toSignal(
      this.weatherLocationControl.valueChanges.pipe(
        tap(() => this.selectedCity.set(undefined)),
        debounceTime(2000),
        filter((value) => !!value),
        switchMap((value) =>
          this._openWeatherApiService.getQueryCities(value as string)
        )
      ),
      { initialValue: [] }
    );
  }

  setSelectedCity(city: NinjaDTOCity) {
    this.selectedCity.set(city);
  }

  addCityToWeatherForecast(mouseEvent: MouseEvent) {
    mouseEvent.stopPropagation();
    const selectedCity = this.selectedCity();
    if (!selectedCity) return;
    this._weatherDataServicer.addForecastLocation(
      selectedCity.latitude,
      selectedCity.longitude,
      selectedCity
    );
  }
}
