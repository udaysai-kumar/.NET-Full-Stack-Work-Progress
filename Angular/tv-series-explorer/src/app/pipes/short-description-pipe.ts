import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'shortDescription', standalone: true })
export class ShortDescriptionPipe implements PipeTransform {
  transform(value: string | null | undefined, maxLength: number = 120): string {
    if (!value) return 'No description available.';
    const plainText = value.replace(/<[^>]+>/g, '');
    return plainText.length > maxLength ? plainText.slice(0, maxLength) + '...' : plainText;
  }
}