import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Film } from '../../services/film-service/film-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-acquisto-modale',
  imports: [CommonModule, FormsModule],
  templateUrl: './acquisto-modale.html',
  styleUrl: './acquisto-modale.css',
})
export class AcquistoModale {
  @Input() film!: Film;
  @Output() chiudi = new EventEmitter<void>();
  @Output() acquista = new EventEmitter<string>();
  chiudiModale() {
    this.chiudi.emit();
  }

  email = '';
  get emailValida(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
  }
  conferma() {
    if (!this.emailValida) return;
    this.acquista.emit(this.email);
  }
}
