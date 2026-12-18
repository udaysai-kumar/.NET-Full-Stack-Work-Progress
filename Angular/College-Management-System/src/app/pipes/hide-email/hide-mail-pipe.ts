// hide-mail.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideMail',
  standalone: true,
})
export class HideMailPipe implements PipeTransform {
  transform(value: string | null | undefined, ...args: unknown[]): string {
    if (!value || !value.includes('@')) {
      return value ?? '';
    }
    const [localPart, domain] = value.split('@');
    const prefix = localPart.slice(0, 3);
    return `${prefix}*****@${domain}`;
  }
}