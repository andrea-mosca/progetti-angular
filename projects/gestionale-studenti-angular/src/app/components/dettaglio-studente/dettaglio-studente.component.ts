import { Component, inject, OnInit } from '@angular/core';
import { BannerUtente } from '../banner-utente/banner-utente';
import { FooterStudente } from '../footer-studente/footer-studente';
import { InfoStudente } from '../info-studente/info-studente';
import { UlterioriInfoStudente } from '../ulteriori-info-studente/ulteriori-info-studente';
import { ValutazioniStudente } from '../valutazioni-studente/valutazioni-studente';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Studente, StudentiServiceService } from '../../services/studenti-service/studenti-service.service';

@Component({
  selector: 'app-dettaglio-studente',
  imports: [CommonModule,BannerUtente, FooterStudente, InfoStudente, UlterioriInfoStudente,ValutazioniStudente],
  templateUrl: './dettaglio-studente.component.html',
  styleUrl: './dettaglio-studente.component.css',
})
export class DettaglioStudenteComponent implements OnInit{
  private route = inject(ActivatedRoute);
  private studentiService= inject(StudentiServiceService);
  private router = inject(Router);
  studente: Studente|null=null;
  

  ngOnInit(): void {
    this.route.params.subscribe(params=>{
      const id=Number(params["id"]);
      this.studente=this.studentiService.getStudentiById(id)?? null;
    });
  }
  tornaLista() {
    this.router.navigate(["/home"]);
  }
}
