import { Pipe, PipeTransform } from '@angular/core';

/**
 * Transforms various error formats (string, Error object, HttpErrorResponse)
 * into a clean, user-friendly message string.
 */
@Pipe({
  name: 'errorMessage',
  standalone: true
})
export class ErrorMessagePipe implements PipeTransform {
  transform(error: unknown): string {
    if (!error) return '';

    if (typeof error === 'string') return error;

    if (error instanceof Error) return error.message;

    // HttpErrorResponse or generic object
    if (typeof error === 'object') {
      const e = error as Record<string, any>;
      if (e['message']) return e['message'];
      if (e['error']?.message) return e['error'].message;
      if (e['statusText']) return `Error ${e['status']}: ${e['statusText']}`;
    }

    return 'An unexpected error occurred. Please try again.';
  }
}
