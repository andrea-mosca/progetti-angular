import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'votoToPercentuale',
})
export class VotoToPercentualePipe implements PipeTransform {
  transform(value:string): string {
    if(!value) return "";
    const votoPercentuale= Number(value.split("/")[0]) *10;
    return `${votoPercentuale}%`
    

  }
}
