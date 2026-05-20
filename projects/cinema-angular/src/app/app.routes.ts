import { Routes } from '@angular/router';
import { HomePageCinema } from './components/home-page-cinema/home-page-cinema';
import { DettaglioFilm } from './components/dettaglio-film/dettaglio-film';

export const routes: Routes = [
    {path:"", component:HomePageCinema},
    {path:"film/:id", component:DettaglioFilm}
];
