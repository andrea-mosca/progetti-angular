import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registrazione-admin-component',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registrazione-admin-component.component.html',
  styleUrl: './registrazione-admin-component.component.css',
})
export class RegistrazioneAdminComponentComponent {
  private fb = inject(FormBuilder);
  private router= inject(Router);
  form = this.fb.group({
    nome: ["",[Validators.required]],
    cognome: ["",[Validators.required]],
    email: ['',[Validators.required, Validators.email]],
    corso: ["",[Validators.required, Validators.pattern(/^[A-Z]{2}-[A-Z][0-9]{4}-[0-9]{2}[A-Z]$/)]],
    password: ["",[Validators.required, Validators.pattern(/ADMIN00$/)]],
    privacy: [false, Validators.requiredTrue]
  });


  registra(){
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.value);
    this.form.reset();
    this.router.navigate(["/"])

     
  }
}
