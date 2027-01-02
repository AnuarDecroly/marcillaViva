import { Component } from '@angular/core';

@Component({
  selector: 'app-politica-privacidad',
  imports: [],
  templateUrl: './politica-privacidad.html',
  styleUrl: './politica-privacidad.css',
})
export class PoliticaPrivacidad {
  ngAfterViewInit() {
    if (location.hash === "#cookies") document.getElementById("cookies")?.scrollIntoView();
  }

}
