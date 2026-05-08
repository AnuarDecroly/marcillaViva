import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Noticia } from '../../interfaces/noticia.interface';
import { NOTICIAS } from '../../../assets/noticias.db';

@Component({
    selector: 'app-blog-component',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './blog-component.html',
    styleUrl: './blog-component.css',
})
export class BlogComponent implements OnInit {

    noticias: Noticia[] = [];

    constructor() { }

    ngOnInit(): void {
        //Las insertamos en orden inverso para que aparezcan las mas modernas primero
        this.noticias = NOTICIAS;
        this.noticias = this.noticias.reverse();
    }
}
