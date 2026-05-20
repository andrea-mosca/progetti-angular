import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-editing-note-studente',
  imports: [FormsModule],
  templateUrl: './editing-note-studente.html',
  styleUrl: './editing-note-studente.css',
})
export class EditingNoteStudente {
  nuovaNota: string="";
  @Output() notaAggiornata = new EventEmitter();

  salvaNota(){
    this.notaAggiornata.emit({
      nota: this.nuovaNota,
      timestamp: new Date().toLocaleString('it-IT')
    });
    this.nuovaNota="";

  }
}

