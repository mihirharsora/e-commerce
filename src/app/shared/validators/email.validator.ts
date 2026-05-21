import { AbstractControl, ValidationErrors } from '@angular/forms';

/**
 * Validates that a control contains a syntactically valid email address.
 */
export function emailValidator(control: AbstractControl): ValidationErrors | null {
  const email = control.value as string;
  const pattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  return email && !pattern.test(email) ? { emailInvalid: true } : null;
}
