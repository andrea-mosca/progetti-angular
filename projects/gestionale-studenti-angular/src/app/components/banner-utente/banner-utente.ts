import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { Studente } from '../../services/studenti-service/studenti-service.service';

@Component({
  selector: 'app-banner-utente',
  imports: [CommonModule],
  templateUrl: './banner-utente.html',
  styleUrl: './banner-utente.css',
})
export class BannerUtente implements OnInit{
  @Input() studente!: Studente;

  colori: string[] = [
  '#e74c3c', 
  '#e67e22', 
  '#f1c40f', 
  '#2ecc71', 
  '#1abc9c',
  '#3498db', 
  '#9b59b6', 
  '#34495e', 
  '#d35400', 
  '#2c3e50'
  ];

  coloreScelto!: string;

  ngOnInit():void{
    const indice = Math.floor(Math.random() * this.colori.length);
    this.coloreScelto = this.colori[indice];
  }

  get acronimo(): string {
    return(this.studente.nome[0]+this.studente.cognome[0]).toUpperCase();
  }
  get nomeCompleto(): string {
    return(this.studente.nome + " "+ this.studente.cognome)
  }
}
