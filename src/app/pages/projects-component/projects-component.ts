import { Component, OnInit } from '@angular/core';
import { CarruselComponent } from "../../components/carrusel/carrusel.component";
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Proyecto } from '../../interfaces/proyecto.interface';
import { PROYECTOS } from '../../../assets/proyectos.db';

@Component({
    selector: 'app-projects-component',
    standalone: true,
    imports: [CarruselComponent, CommonModule],
    templateUrl: './projects-component.html',
    styleUrl: './projects-component.css',
})
export class ProjectsComponent implements OnInit {
    videos = false;

    proyectos: Proyecto[] = [];

    constructor(
        private sanitizer: DomSanitizer
    ) { }

    ngOnInit() {

        this.proyectos = PROYECTOS;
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