import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Noticia } from '../../interfaces/noticia.interface';
import { NOTICIAS } from '../../../assets/noticias.db';

@Component({
    selector: 'app-noticia',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './noticia-component.html',
    styleUrl: './noticia-component.css',
})
export class NoticiaComponent implements OnInit {

    noticia: Noticia | undefined;

    constructor(
        private route: ActivatedRoute,
        private http: HttpClient
    ) { }

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));

        this.noticia = NOTICIAS.find(n => n.id === id);
        // this.http.get<any[]>('assets/noticias.json').subscribe(data => {
        //     this.noticia = data.find(n => n.id === id);
        // });
    }
}
