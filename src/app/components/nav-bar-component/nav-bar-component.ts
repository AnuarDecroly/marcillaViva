import { Component, AfterViewInit, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Fechas en horario peninsular español (CET).
const christmasStart = Date.parse('2026-12-12T00:00:00+01:00');
const christmasEnd = Date.parse('2027-01-07T00:00:00+01:00');

function isChristmasThemeActive(): boolean {
  const now = Date.now();
  return now >= christmasStart && now < christmasEnd;
}

@Component({
  selector: 'app-nav-bar-component',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-bar-component.html',
  styleUrls: ['./nav-bar-component.css'],
  host: { '[class.christmas-theme]': 'christmasTheme()' },
  styles: [`
    :host(.christmas-theme) .navbar-mv {
      --bs-dark-rgb: 17, 53, 42;
      background-image: linear-gradient(110deg, #102d25, #194a39 60%, #102d25);
      border-bottom: 2px solid #d5b66d;
    }

    :host(.christmas-theme) .navbar-brand img {
      outline: 1px solid #e6ca82;
      outline-offset: 3px;
      box-shadow: 0 0 12px #f4cc754d;
    }

    :host(.christmas-theme) .nav-link.active {
      color: #ffe4a3;
    }
  `],
})

export class NavBarComponent implements AfterViewInit {

  protected readonly christmasTheme = signal(isChristmasThemeActive());
  private readonly destroyRef = inject(DestroyRef);

  ngAfterViewInit(): void {
    if (Date.now() < christmasEnd) {
      const timer = window.setInterval(() => {
        this.christmasTheme.set(isChristmasThemeActive());
        if (Date.now() >= christmasEnd) window.clearInterval(timer);
      }, 1000);
      this.destroyRef.onDestroy(() => window.clearInterval(timer));
    }

    // Seleccionamos todos los enlaces dentro del navbar
    const navLinks = document.querySelectorAll('#navbarNav .nav-link');
    const navbar = document.getElementById('navbarNav');

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navbar?.classList.contains('show')) {
          // Utilizamos la API de Bootstrap para colapsar el menú
          const bsCollapse = new (window as any).bootstrap.Collapse(navbar, { toggle: false });
          bsCollapse.hide();
        }
      });
    });
  }
}
