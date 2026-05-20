import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private router=inject(Router);

  logout(){

    localStorage.removeItem("utente");
    alert("Logout Effettuato correttamente")
    this.router.navigate(["/"])
  }
  get utenteLoggato():boolean{
    return localStorage.getItem("utente")==="ADMIN00";
  }

  
}
