// hide-no.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideno',
  standalone: true,
})
export class HidenoPipe implements PipeTransform {
  transform(value: number | string | null | undefined): string {
    if (value === null || value === undefined) {
      return '';
    }
    const digits = String(value);
    if (digits.length <= 4) {
      return digits;
    }
    return '*'.repeat(digits.length - 4) + digits.slice(-4);
  }
}