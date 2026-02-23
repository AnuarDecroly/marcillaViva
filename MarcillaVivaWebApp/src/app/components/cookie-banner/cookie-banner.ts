import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 IMPORTANTE

@Component({
  selector: 'app-cookie-banner',
  standalone: true,       // 👈 indica que es standalone
  imports: [CommonModule], // 👈 necesario para ngIf, ngFor
  templateUrl: './cookie-banner.html',
  styleUrls: ['./cookie-banner.css']
})
export class CookieBannerComponent implements OnInit {

  visible = false;

  ngOnInit(): void {
    if (!localStorage.getItem('cookiesAceptadas')) {
      this.visible = true;
    }
  }

  aceptar() {
    localStorage.setItem('cookiesAceptadas', 'true');
    this.visible = false;
  }
}