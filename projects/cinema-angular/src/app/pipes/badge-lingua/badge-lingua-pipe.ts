import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'badgeLingua',
})
export class BadgeLinguaPipe implements PipeTransform {
  transform(value: string): string {
    if(value==="it"){
      return "ita";
    }else if(value==="en"){
      return "eng";
    }else return "altra-lingua";
  }
}
