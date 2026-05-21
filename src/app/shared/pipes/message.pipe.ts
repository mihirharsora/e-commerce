import { Pipe, PipeTransform } from '@angular/core';

/**
 * Simple pipe to format a message object or string for display.
 * Accepts either a plain string or an object with `summary` and optional `detail`.
 */
@Pipe({
  name: 'message',
  standalone: true
})
export class MessagePipe implements PipeTransform {
  transform(value: string | { summary: string; detail?: string }): string {
    if (typeof value === 'string') return value;
    const { summary, detail } = value;
    return detail ? `${summary}: ${detail}` : summary;
  }
}
