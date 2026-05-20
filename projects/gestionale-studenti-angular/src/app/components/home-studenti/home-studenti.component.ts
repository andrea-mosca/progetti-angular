import { Component, inject, OnInit } from '@angular/core';
import { StudentiServiceService } from '../../services/studenti-service/studenti-service.service';
import { CommonModule } from '@angular/common';
import { PercentualeColorePipe } from '../../pipes/percentuale colore/percentuale-colore-pipe';
import { Router } from '@angular/router';
@Component({
  selector: 'app-home-studenti',
  imports: [CommonModule, PercentualeColorePipe],
  templateUrl: './home-studenti.component.html',
  styleUrl: './home-studenti.component.css',
})
export class HomeStudentiComponent implements OnInit {
  private studentiService = inject(StudentiServiceService);
  studenti$=this.studentiService.studenti$;

  ngOnInit(): void {
    this.studentiService.caricaStudenti();
    console.log(this.studentiService);
    
  }

  private router = inject(Router);
  
  dettaglioStudente(id:number):void{
    this.router.navigate(["/studente", id])
  }
}
