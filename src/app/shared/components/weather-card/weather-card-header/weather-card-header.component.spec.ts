import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeatherCardHeaderComponent } from './weather-card-header.component';

describe('WeatherCardHeaderComponent', () => {
  let component: WeatherCardHeaderComponent;
  let fixture: ComponentFixture<WeatherCardHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherCardHeaderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WeatherCardHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
