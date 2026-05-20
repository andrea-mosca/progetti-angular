import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CardFilm } from '../card-film/card-film';
import { CommonModule } from '@angular/common';
import { Film } from '../../services/film-service/film-service';

@Component({
  selector: 'app-lista-film',
  imports: [CardFilm, CommonModule],
  templateUrl: './lista-film.html',
  styleUrl: './lista-film.css',
})
export class ListaFilm {
  @Input() films: any[] = [];

  filmAperto: Film | null = null;

  toggleFilm(film: Film) {
    if (this.filmAperto === film) {
      this.filmAperto = null;
    } else {
      this.filmAperto = film;
    }
  }

  @Output() acquista = new EventEmitter<Film>();
  @Input() acquisti: Map<number, string> = new Map();
}
