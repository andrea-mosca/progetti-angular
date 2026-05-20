import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'percentualeColore',
})
export class PercentualeColorePipe implements PipeTransform {
  transform(value: number): string {
    if(value <=70){
      return "color:red"
    }else if(value>70 && value<=89){
      return "color:orange"
    }else{
      return "color:green"
    }
  }
}
