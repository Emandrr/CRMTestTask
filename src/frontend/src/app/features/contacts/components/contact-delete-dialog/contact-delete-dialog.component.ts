import { Component, input, output } from '@angular/core';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import { Contact } from '../../data-access/contact.models';

@Component({
  selector: 'app-contact-delete-dialog',
  standalone: true,
  imports: [ModalComponent],
  templateUrl: './contact-delete-dialog.component.html',
  styleUrl: './contact-delete-dialog.component.scss',
})
export class ContactDeleteDialogComponent {
  readonly contact = input.required<Contact>();
  readonly saving = input(false);

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}
