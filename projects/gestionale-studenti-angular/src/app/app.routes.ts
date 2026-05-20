import { Routes } from '@angular/router';
import { HomeStudentiComponent } from './components/home-studenti/home-studenti.component';
import { DettaglioStudenteComponent } from './components/dettaglio-studente/dettaglio-studente.component';
import { LoginAdminComponent } from './components/login-admin/login-admin.component';
import { autorizzazioneStudentiGuard } from './guards/autorizzazione-studenti.guard';
import { RegistrazioneAdminComponentComponent } from './components/registrazione-admin-component/registrazione-admin-component.component';

export const routes: Routes = [
    {path:"", component:LoginAdminComponent},
    {path:"registrazione", component:RegistrazioneAdminComponentComponent},
    {path:"home", component: HomeStudentiComponent, canActivate:[autorizzazioneStudentiGuard]},
    {path:"studente/:id", component: DettaglioStudenteComponent, canActivate:[autorizzazioneStudentiGuard]}
];
