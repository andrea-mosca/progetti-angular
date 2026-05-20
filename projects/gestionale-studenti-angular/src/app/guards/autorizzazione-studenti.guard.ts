import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const autorizzazioneStudentiGuard: CanActivateFn = (route, state) => {
  const router= inject(Router);
  const utente = localStorage.getItem("utente");

  if(utente==="ADMIN00"){
    return true;
  }else{
    router.navigate(["/"]);
    return false;
  }
};
