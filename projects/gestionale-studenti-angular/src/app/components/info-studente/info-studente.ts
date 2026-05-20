import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { Studente } from '../../services/studenti-service/studenti-service.service';

@Component({
  selector: 'app-info-studente',
  imports: [CommonModule],
  templateUrl: './info-studente.html',
  styleUrl: './info-studente.css',
})
export class InfoStudente implements OnInit{
  // @Input() eta:number|string=28;
  // @Input() corso:string="Tecnico Programmatore Siti Web";
  // @Input() codiceClasse:string="CS-301-B";
  @Input() dataIscrizione= new Date();

  @Input() studente!: Studente;
  infoStudenteArray: any[] = [];

  ngOnInit():void {
    this.infoStudenteArray = [
      { label: 'Età', value: this.studente.eta },
      { label: 'Corso di studi', value: this.studente.corsoStudi },
      { label: 'Codice classe', value: this.studente.codiceClasse },
      { label: 'Data iscrizione', value: this.dataIscrizione, isDate: true }
    ];
  }

}
