// concat.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'concat',
  standalone: true,
})
export class ConcarPipe implements PipeTransform {
  transform(value: string | null | undefined, suffix = ' sai'): string {
    if (!value) {
      return suffix.trim();
    }
    return value.concat(suffix);
  }
}