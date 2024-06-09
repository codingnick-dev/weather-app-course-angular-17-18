import { Component } from '@angular/core';
import { MainHeaderComponent } from '../../shared/main-header/main-header.component';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [MainHeaderComponent],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss',
})
export class MainPageComponent {}
