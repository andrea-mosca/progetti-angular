import { Component, Input } from '@angular/core';
import { PercentualeColorePipe } from '../../pipes/percentuale colore/percentuale-colore-pipe';
import { LunghezzaBarraPresenza } from '../../directives/lunghezza-barra/lunghezza-barra-presenza';
import { EditingNoteStudente } from '../editing-note-studente/editing-note-studente';
import { Studente } from '../../services/studenti-service/studenti-service.service';

@Component({
  selector: 'app-ulteriori-info-studente',
  imports: [PercentualeColorePipe, LunghezzaBarraPresenza, EditingNoteStudente],
  templateUrl: './ulteriori-info-studente.html',
  styleUrl: './ulteriori-info-studente.css',
})
export class UlterioriInfoStudente {
  // @Input() percentualeFrequenza: number=89;
  @Input() note: string="Ottima partecipazione durante le discussioni in classe";

  @Input() studente!:Studente;
  storicoModifiche: string[]=[];

  aggiornaNota(event: {nota:string; timestamp:string}){
    this.note=event.nota;
    this.storicoModifiche.push(event.timestamp);

  }


  get classNote():string{
    const lunghezza=this.note.length;
    if (lunghezza < 50) {
    return 'note-breve';
  } else if (lunghezza < 100) {
    return 'note-media';
  } else {
    return 'note-lunga';
  }
  }
}
