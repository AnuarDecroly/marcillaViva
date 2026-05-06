import { Component, OnInit } from '@angular/core';
import { CarruselComponent } from "../../components/carrusel/carrusel.component";
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-projects-component',
  standalone: true,
  imports: [CarruselComponent, HttpClientModule, CommonModule],
  templateUrl: './projects-component.html',
  styleUrl: './projects-component.css',
})
export class ProjectsComponent implements OnInit {

  proyectos: any[] = [];

  constructor(
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.http.get<any>('assets/proyectos.json')
      .subscribe(data => {
        this.proyectos = data;
      });
  }

  getYoutubeEmbedUrl(url: string): string {
    if (!url) return '';

    if (url.includes('youtu.be')) {
      return `https://www.youtube.com/embed/${url.split('youtu.be/')[1].split('?')[0]}`;
    }

    if (url.includes('shorts')) {
      return `https://www.youtube.com/embed/${url.split('shorts/')[1].split('?')[0]}`;
    }

    return url;
  }

  getSafeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      this.getYoutubeEmbedUrl(url)
    );
  }

}