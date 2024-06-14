import { Component, Signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { distinctUntilChanged, interval, map, startWith } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-main-header',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './main-header.component.html',
  styleUrl: './main-header.component.scss',
})
export class MainHeaderComponent {
  currentDate: Signal<string | undefined>;

  constructor() {
    this.currentDate = toSignal(
      interval(1000).pipe(
        startWith(0),
        map(() => {
          const currentDate = new Date();
          return `${currentDate.toLocaleDateString('en-US', {
            dateStyle: 'full',
          })} ${currentDate.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          })}`;
        }),
        distinctUntilChanged()
      )
    );
  }
}
