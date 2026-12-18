// reverse.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  standalone: true,
})
export class ReversePipe implements PipeTransform {
  transform(value: string | null | undefined, ...args: unknown[]): string {
    if (!value) {
      return '';
    }
    return value.split('').reverse().join('');
  }
}