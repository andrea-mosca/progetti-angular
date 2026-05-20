import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[applunghezzabarrapresenza]'
})
export class LunghezzaBarraPresenza implements OnInit {

  // percentuale è il valore ricevuto dall'html: (percentualeFrequenza)
  //  [applunghezzabarrapresenza]="percentualeFrequenza"
  @Input('applunghezzabarrapresenza') percentuale!: number;


  // ElementRef è il div su cui è applicata la direttiva
  constructor(private el: ElementRef) {}

    private getColore(valore:number):string{
    if(valore <=70){
      return "red"
    }else if(valore>70 && valore<=89){
      return "orange"
    }else{
      return "green"
    }
  }
  private setStile(){
    this.el.nativeElement.style.width = `${this.percentuale}%`;
     this.el.nativeElement.style.backgroundColor = this.getColore(this.percentuale);
  }

  // una volta creata la direttiva,eseguo il metodo setStile
  ngOnInit(): void {
    this.setStile()
  }

}