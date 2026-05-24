import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import {
  contactBirthDateValidator,
  contactJobTitleValidator,
  contactNameValidator,
  contactPhoneValidator,
  contactValidationMessage,
} from '../../../../shared/validators/contact.validators';
import { Contact, ContactFormMode, ContactPayload } from '../../data-access/contact.models';

@Component({
  selector: 'app-contact-form-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent],
  templateUrl: './contact-form-dialog.component.html',
  styleUrl: './contact-form-dialog.component.scss',
})
export class ContactFormDialogComponent {
  private readonly fb = inject(FormBuilder);

  readonly mode = input.required<ContactFormMode>();
  readonly contact = input<Contact | null>(null);
  readonly saving = input(false);

  readonly submitted = output<ContactPayload>();
  readonly cancelled = output<void>();

  readonly form = this.fb.nonNullable.group({
    name: ['', [contactNameValidator()]],
    mobilePhone: ['', [contactPhoneValidator()]],
    jobTitle: ['', [contactJobTitleValidator()]],
    birthDate: ['', [contactBirthDateValidator()]],
  });

  constructor() {
    effect(() => {
      if (this.mode() === 'create') {
        this.form.reset({
          name: '',
          mobilePhone: '',
          jobTitle: '',
          birthDate: '',
        });
        return;
      }

      const source = this.contact();
      if (source) {
        this.form.patchValue({
          name: source.name,
          mobilePhone: source.mobilePhone,
          jobTitle: source.jobTitle,
          birthDate: toDateInputValue(source.birthDate),
        });
      }
    });
  }

  get title(): string {
    return this.mode() === 'create' ? 'Новый контакт' : 'Редактирование';
  }

  get subtitle(): string {
    return this.mode() === 'create'
      ? 'Заполните данные и сохраните запись'
      : 'Измените поля и подтвердите сохранение';
  }

  message(controlName: keyof typeof this.form.controls): string {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return '';
    }
    return contactValidationMessage(control.errors);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    const raw = this.form.getRawValue();
    const payload: ContactPayload = {
      name: raw.name.trim(),
      mobilePhone: raw.mobilePhone.trim(),
      jobTitle: raw.jobTitle.trim(),
      birthDate: toApiDate(raw.birthDate),
    };

    this.submitted.emit(payload);
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}

function toDateInputValue(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    return '';
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function toApiDate(dateInput: string): string {
  const [y, m, d] = dateInput.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return date.toISOString();
}
