import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Relato } from '../../interfaces/relato.interface';
import { RELATOS } from '../../../assets/relatos.db';

@Component({
    selector: 'app-contenedor',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './contenedor-component.html',
    styleUrl: './contenedor-component.css',
})
export class ContenedorComponent implements OnInit {

    relatos: Relato[] = [];
    contenedor: any;
    indiceActual = 0;

    private routerActive = inject(ActivatedRoute);
    private router = inject(Router);

    constructor() { }

    ngOnInit(): void {
        const id = Number(this.routerActive.snapshot.paramMap.get('id'));

        this.relatos = RELATOS;
        this.indiceActual = this.relatos.findIndex(r => r.id === id);
        this.contenedor = this.relatos[this.indiceActual];
    }

    siguienteRelato(): void {
        if (this.indiceActual < this.relatos.length - 1) {
            this.indiceActual++;
            this.router.navigate(['/relato', this.indiceActual]);
            this.contenedor = this.relatos[this.indiceActual];
        }
    }

    relatoAnterior(): void {
        if (this.indiceActual > 0) {
            this.indiceActual--;
            this.router.navigate(['/relato', this.indiceActual]);
            this.contenedor = this.relatos[this.indiceActual];
        }
    }

    get contenidoFormateado(): string {
        return this.contenedor?.contenido.replace(/\n/g, '<br>') || '';
    }

}
