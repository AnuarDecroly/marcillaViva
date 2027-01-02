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
    activo = '';
    reproductor?: SafeResourceUrl;

    proyectos: Proyecto[] = [];

    constructor(
        private sanitizer: DomSanitizer
    ) { }

    ngOnInit() {

        this.proyectos = PROYECTOS;
    }

    miniatura(video: string): string {
        const id = video === 'canal' ? 'bA4O4bJejY8' : video.split('/').pop()?.split('?')[0];
        return 'assets/miniaturas/' + id + '.jpg';
    }

    reproducir(video: string) {
        const id = video.split('/').pop()?.split('?')[0];
        if (!id || !/^[a-zA-Z0-9_-]{11}$/.test(id) && video !== 'canal') return;
        const ruta = video === 'canal' ? 'videoseries?list=UULJW3dpkh6TgckSOhCTyQUg&' : id + '?';
        this.reproductor = this.sanitizer.bypassSecurityTrustResourceUrl(
            'https://www.youtube-nocookie.com/embed/' + ruta + 'autoplay=1'
        );
        this.activo = video;
    }
}
