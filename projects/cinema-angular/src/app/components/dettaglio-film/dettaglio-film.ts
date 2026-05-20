import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Film, FilmService } from '../../services/film-service/film-service';
import { ActivatedRoute, Router } from '@angular/router';
import { BadgeLinguaPipe } from '../../pipes/badge-lingua/badge-lingua-pipe';
import { DurataFilmPipe } from '../../pipes/durata-film/durata-film-pipe';
import { AcquistoModale } from '../acquisto-modale/acquisto-modale';

@Component({
  selector: 'app-dettaglio-film',
  imports: [CommonModule, BadgeLinguaPipe, DurataFilmPipe, AcquistoModale],
  templateUrl: './dettaglio-film.html',
  styleUrl: './dettaglio-film.css',
})
export class DettaglioFilm implements OnInit {
  private filmsService = inject(FilmService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  film: Film | undefined;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.film = this.filmsService.getFilmById(id);
  }
  get linguaColore() {
    if (!this.film) return '';
    if (this.film.lingua === 'it') return 'green-card';
    else if (this.film.lingua === 'en') return 'blue-card';
    else return 'red-card';
  }
  tornaLista() {
    this.router.navigate(['']);
  }
  // modale
  filmSelezionato: Film | null = null;
  apriModale(film: Film) {
    this.filmSelezionato = film;
  }
  chiudiModale() {
    this.filmSelezionato = null;
  }
}
