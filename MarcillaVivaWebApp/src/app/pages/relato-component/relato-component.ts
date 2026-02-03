import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-relatos-component',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './relato-component.html',
  styleUrl: './relato-component.css',
})
export class RelatoComponent implements OnInit {

  relatos: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('assets/relatos.json')
      .subscribe(data => {
        this.relatos = data;
      });
  }
}
