import { Component, inject } from '@angular/core';
import { ListaFilm } from '../lista-film/lista-film';
import { FormsModule } from '@angular/forms';
import { Film, FilmService } from '../../services/film-service/film-service';
import { Router } from '@angular/router';
import { AcquistoModale } from '../acquisto-modale/acquisto-modale';
@Component({
  selector: 'app-home-page-cinema',
  imports: [ListaFilm, FormsModule, AcquistoModale],
  templateUrl: './home-page-cinema.html',
  styleUrl: './home-page-cinema.css',
})
export class HomePageCinema {
  private filmService = inject(FilmService);
  films = this.filmService.getFilms();

  cercaFilm: string = '';
  linguaSelezionata: string = 'all';
  genereSelezionato: string = 'all';

  get filmEvidenza() {
    return this.films.filter((film) => film.rating >= 8);
  }
  get filmsLinguaOriginale() {
    return this.films.filter((film) => film.lingua === 'fr' || film.lingua === 'ja');
  }

  get filtraFilmNome() {
    return this.films.filter((film) => {
      const filmTrovato = film.titolo.toLowerCase().includes(this.cercaFilm.toLocaleLowerCase());

      const lingua = this.linguaSelezionata === 'all' || film.lingua === this.linguaSelezionata;

      const genere = this.genereSelezionato === 'all' || film.genere === this.genereSelezionato;

      return filmTrovato && lingua && genere;
    });
  }

  filmSelezionato: Film | null = null;
  acquisti = new Map<number, string>();
  apriModale(film: Film) {
    console.log(film);

    this.filmSelezionato = film;
  }

  chiudiModale() {
    this.filmSelezionato = null;
  }
  confermaAcquisto(email: string) {
    if (!this.filmSelezionato) return;

    this.acquisti.set(this.filmSelezionato.id, email);

    this.filmSelezionato = null;
  }
}
