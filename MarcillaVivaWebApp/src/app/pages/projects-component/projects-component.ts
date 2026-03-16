import { Component, OnInit } from '@angular/core';
import { CarruselComponent } from "../../components/carrusel/carrusel.component";
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects-component',
  standalone: true,
  imports: [CarruselComponent, HttpClientModule, CommonModule],
  templateUrl: './projects-component.html',
  styleUrl: './projects-component.css',
})
export class ProjectsComponent implements OnInit {

  proyectos: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('assets/proyectos.json')
      .subscribe(data => {
        this.proyectos = data.proyectos;
      });
  }

}