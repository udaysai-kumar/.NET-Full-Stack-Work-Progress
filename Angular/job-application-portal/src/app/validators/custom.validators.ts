import {
  AbstractControl,
  FormArray,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';

export const nameValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = String(control.value ?? '');
  if (!value) {
    return null;
  }

  return /^[\p{L} ]+$/u.test(value) && value.trim().length > 0
    ? null
    : { name: true };
};

export const emailDomainValidator = (allowedDomains: readonly string[]): ValidatorFn =>
  (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();
    if (!value) {
      return null;
    }

    const domain = value.slice(value.lastIndexOf('@') + 1).toLowerCase();
    return allowedDomains.some((allowed) => allowed.toLowerCase() === domain)
      ? null
      : { emailDomain: true };
  };

export const passwordStrengthValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const value = String(control.value ?? '');
  if (!value) {
    return null;
  }

  const errors: ValidationErrors = {};
  if (value.length < 6) errors['minLength'] = true;
  if (!/[A-Z]/.test(value)) errors['uppercase'] = true;
  if (!/[a-z]/.test(value)) errors['lowercase'] = true;
  if (!/\d/.test(value)) errors['number'] = true;
  if (!/[^A-Za-z0-9\s]/.test(value)) errors['special'] = true;
  if (/\s/.test(value)) errors['whitespace'] = true;
  return Object.keys(errors).length ? errors : null;
};

export const passwordMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmation = control.get('confirmPassword')?.value;
  return !password || !confirmation || password === confirmation
    ? null
    : { passwordMismatch: true };
};

export const minimumAgeValidator = (minimumAge: number): ValidatorFn =>
  (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '');
    if (!value) {
      return null;
    }

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) {
      return { minimumAge: true };
    }

    const [, yearText, monthText, dayText] = match;
    const year = Number(yearText);
    const month = Number(monthText);
    const day = Number(dayText);
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (
      birthDate.getFullYear() !== year ||
      birthDate.getMonth() !== month - 1 ||
      birthDate.getDate() !== day ||
      birthDate > today
    ) {
      return { minimumAge: true };
    }

    let age = today.getFullYear() - year;
    if (
      today.getMonth() < month - 1 ||
      (today.getMonth() === month - 1 && today.getDate() < day)
    ) {
      age--;
    }

    return age >= minimumAge ? null : { minimumAge: true };
  };

export const usernameValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const value = String(control.value ?? '');
  if (!value) {
    return null;
  }

  return /^[A-Za-z][A-Za-z0-9_]*$/.test(value) ? null : { username: true };
};

export const uniqueSkillNamesValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  if (!(control instanceof FormArray)) {
    return null;
  }

  const names = control.controls
    .map((skill) => String(skill.get('name')?.value ?? '').trim().toLowerCase())
    .filter(Boolean);

  return new Set(names).size === names.length ? null : { duplicateSkillNames: true };
};
