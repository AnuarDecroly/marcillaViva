import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contenedor',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './contenedor-component.html',
  styleUrl: './contenedor-component.css',
})
export class ContenedorComponent implements OnInit {

  relatos: any[] = [];
  contenedor: any;
  indiceActual = 0;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.http.get<any[]>('assets/relatos.json').subscribe(data => {
      this.relatos = data;
      this.indiceActual = this.relatos.findIndex(r => r.id === id);
      this.contenedor = this.relatos[this.indiceActual];
    });
  }

  siguienteRelato(): void {
    if (this.indiceActual < this.relatos.length - 1) {
      this.indiceActual++;
      this.contenedor = this.relatos[this.indiceActual];
    }
  }

  relatoAnterior(): void {
    if (this.indiceActual > 0) {
      this.indiceActual--;
      this.contenedor = this.relatos[this.indiceActual];
    }
  }

  get contenidoFormateado(): string {
    return this.contenedor?.contenido.replace(/\n/g, '<br>') || '';
  }
}
