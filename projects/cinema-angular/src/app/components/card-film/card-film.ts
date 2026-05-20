import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { DurataFilmPipe } from '../../pipes/durata-film/durata-film-pipe';
import { BadgeLinguaPipe } from '../../pipes/badge-lingua/badge-lingua-pipe';
import { CardEffect } from '../../directives/card-effect/card-effect';
import { Router } from '@angular/router';
import { Film } from '../../services/film-service/film-service';
import { AcquistoModale } from '../acquisto-modale/acquisto-modale';

@Component({
  selector: 'app-card-film',
  imports: [CommonModule, DurataFilmPipe, BadgeLinguaPipe, CardEffect, AcquistoModale],
  templateUrl: './card-film.html',
  styleUrl: './card-film.css',
})
export class CardFilm {
  private router = inject(Router);
  @Input() film!: Film;
  @Input() emailAcquisto?: string | null = null;

  @Input() aperto = false;
  @Output() seleziona = new EventEmitter<void>();

  onSeleziona() {
    this.seleziona.emit();
  }

  get linguaColore() {
    if (this.film.lingua === 'it') return 'green-card';
    else if (this.film.lingua === 'en') return 'blue-card';
    else return 'red-card';
  }

  dettaglioFilm() {
    this.router.navigate(['/film', this.film.id]);
  }

  @Output() acquista = new EventEmitter<Film>();
  apriModale() {
    this.acquista.emit(this.film);
  }
}
