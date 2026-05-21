import { AbstractControl, ValidationErrors } from '@angular/forms';

/**
 * Validates password strength: at least 8 characters, containing letters and numbers.
 */
export function passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
  const pwd = control.value as string;
  const strong = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(pwd);
  return pwd && !strong ? { weakPassword: true } : null;
}
