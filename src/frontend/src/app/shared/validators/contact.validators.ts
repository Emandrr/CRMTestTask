import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';


export const CONTACT_VALIDATION = {
  nameMin: 2,
  nameMax: 100,
  jobTitleMin: 2,
  jobTitleMax: 100,
  phonePattern: /^\+?[1-9]\d{7,14}$/,
  minAgeYears: 1,
  maxAgeYears: 120,
} as const;

const NAME_PATTERN = /^[\p{L}\p{M}'\-\s.]+$/u;

export function contactNameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value as string)?.trim() ?? '';
    if (!value) {
      return { required: true };
    }
    if (value.length < CONTACT_VALIDATION.nameMin) {
      return { minlength: { requiredLength: CONTACT_VALIDATION.nameMin, actualLength: value.length } };
    }
    if (value.length > CONTACT_VALIDATION.nameMax) {
      return { maxlength: { requiredLength: CONTACT_VALIDATION.nameMax, actualLength: value.length } };
    }
    if (!NAME_PATTERN.test(value)) {
      return { nameFormat: true };
    }
    return null;
  };
}

export function contactPhoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value as string)?.trim() ?? '';
    if (!value) {
      return { required: true };
    }
    if (!CONTACT_VALIDATION.phonePattern.test(value)) {
      return { phoneFormat: true };
    }
    return null;
  };
}

export function contactJobTitleValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value as string)?.trim() ?? '';
    if (!value) {
      return { required: true };
    }
    if (value.length < CONTACT_VALIDATION.jobTitleMin) {
      return { minlength: { requiredLength: CONTACT_VALIDATION.jobTitleMin, actualLength: value.length } };
    }
    if (value.length > CONTACT_VALIDATION.jobTitleMax) {
      return { maxlength: { requiredLength: CONTACT_VALIDATION.jobTitleMax, actualLength: value.length } };
    }
    return null;
  };
}

export function contactBirthDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = control.value;
    if (!raw) {
      return { required: true };
    }

    const date = raw instanceof Date ? raw : new Date(raw);
    if (Number.isNaN(date.getTime())) {
      return { invalidDate: true };
    }

    const today = startOfDay(new Date());
    const birth = startOfDay(date);

    if (birth >= today) {
      return { futureDate: true };
    }

    const age = ageInYears(birth, today);
    if (age < CONTACT_VALIDATION.minAgeYears) {
      return { tooYoung: { minAge: CONTACT_VALIDATION.minAgeYears } };
    }
    if (age > CONTACT_VALIDATION.maxAgeYears) {
      return { tooOld: { maxAge: CONTACT_VALIDATION.maxAgeYears } };
    }

    return null;
  };
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function ageInYears(birth: Date, reference: Date): number {
  let age = reference.getFullYear() - birth.getFullYear();
  const monthDiff = reference.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && reference.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export function contactValidationMessage(errors: ValidationErrors | null): string {
  if (!errors) {
    return '';
  }
  if (errors['required']) {
    return 'Обязательное поле';
  }
  if (errors['minlength']) {
    return `Минимум ${errors['minlength'].requiredLength} символа`;
  }
  if (errors['maxlength']) {
    return `Не более ${errors['maxlength'].requiredLength} символов`;
  }
  if (errors['nameFormat']) {
    return 'Имя может содержать только буквы, пробелы, дефис и апостроф';
  }
  if (errors['phoneFormat']) {
    return 'Формат: +79991234567 или 79991234567 (8–15 цифр после кода)';
  }
  if (errors['futureDate']) {
    return 'Дата рождения должна быть в прошлом';
  }
  if (errors['invalidDate']) {
    return 'Некорректная дата';
  }
  if (errors['tooYoung']) {
    return `Возраст не менее ${errors['tooYoung'].minAge} лет`;
  }
  if (errors['tooOld']) {
    return `Укажите реалистичную дату (до ${errors['tooOld'].maxAge} лет)`;
  }
  return 'Некорректное значение';
}
