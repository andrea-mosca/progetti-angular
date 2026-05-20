import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError } from 'rxjs';


export interface Valutazione {
  argomento: string;
  valutazione: string;
}
export interface Studente {
  id:number;
  nome:string;
  cognome:string;
  eta:number;
  corsoStudi:string;
  codiceClasse: string;
  presenza:number;
  valutazioni:Valutazione[];
}
@Injectable({
  providedIn: 'root',
})
export class StudentiServiceService {
  private http= inject(HttpClient);
  private readonly apiUrl ="https://6a017ff436fb6ad04de108d5.mockapi.io/v1/dashboard";
  // immagazzino dati privatamente
  private studentiSubject= new BehaviorSubject<Studente[]>([]);
  // li rendo pubblici
  public studenti$ = this.studentiSubject.asObservable();
  // li carico
  caricaStudenti() :void{
    // non passo <Studente[]> ma <any[]> per poter modificare le proprietà
    // nel formato camelCase dell'interface
    this.http.get<any[]>(this.apiUrl).pipe(
      catchError(error =>{
        console.error(error);
        return [];
      })
    ).subscribe(studenti=>{
      // adatto le proprietà con il - al camelCase dell'interface
      const studentiAdattati:Studente[]=studenti.map(studente=>({
        ...studente,
        corsoStudi: studente["corso-studi"],
        codiceClasse: studente["codice-classe"]
      }));
      this.studentiSubject.next(studentiAdattati);//aggiorno i dati
    })
  }

  getStudentiById(id:number):Studente | undefined {
    return this.studentiSubject.value.find(studente=>studente.id===id)
  }
}
