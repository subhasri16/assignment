import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBarComponent } from './shared/components/search-bar/search-bar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SearchBarComponent],
  template: `
    <header class="header">
      <h1>🎬 Movie Hub</h1>
      <app-search-bar></app-search-bar>
    </header>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .header {
      display: flex; align-items: center; gap: 16px;
      background: #111; padding: 12px; color: #fff;
      position: sticky; top: 0; z-index: 100;
    }
    h1 { margin: 0; font-size: 1.8rem; }
  `]
})
export class AppComponent {}
