import { Component, Input } from '@angular/core';
import { VotoToPercentualePipe } from '../../pipes/voto in percentuale/voto-to-percentuale-pipe';
import { CommonModule } from '@angular/common';
import { Valutazione } from '../../services/studenti-service/studenti-service.service';

@Component({
  selector: 'app-valutazioni-studente',
  imports: [CommonModule ,VotoToPercentualePipe],
  templateUrl: './valutazioni-studente.html',
  styleUrl: './valutazioni-studente.css',
})
export class ValutazioniStudente {
  // @Input() valutazioneStrutturaDati: number=10;
  // @Input() valutazioneAlgoritmi: number=8.3;
  // @Input() valutazioneUserInterface: number=7.5;
  // @Input() valutazioneSviluppoWeb: number=10;
  // @Input() valutazioneSicurezza: number=6.6;
  @Input() valutazioni!: Valutazione[];
  
}
