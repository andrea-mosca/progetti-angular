import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-admin',
  imports: [FormsModule],
  templateUrl: './login-admin.component.html',
  styleUrl: './login-admin.component.css',
})
export class LoginAdminComponent {
  private router = inject(Router);
  value:string="";
  login(){

    if(this.value==="ADMIN00"){
      localStorage.setItem("utente","ADMIN00");
      this.router.navigate(["/home"]);
    }else{
      alert("accesso negato")
    }
  }
  registrazione(){
    this.router.navigate(["registrazione"]);
  }
}
