import { Component, AfterViewInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav-bar-component',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-bar-component.html',
  styleUrls: ['./nav-bar-component.css'],
})

export class NavBarComponent implements AfterViewInit {

  ngAfterViewInit(): void {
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
