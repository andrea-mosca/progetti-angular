import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'durataFilm',
})
export class DurataFilmPipe implements PipeTransform {
  transform(value: number): string {
    const ore = Math.floor(value/60);
    const minuti = value %60;
    return `${ore}h ${minuti}m`;
  }
}
