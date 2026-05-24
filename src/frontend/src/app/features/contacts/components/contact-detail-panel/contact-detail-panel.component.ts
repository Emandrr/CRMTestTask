import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Contact } from '../../data-access/contact.models';

@Component({
  selector: 'app-contact-detail-panel',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './contact-detail-panel.component.html',
  styleUrl: './contact-detail-panel.component.scss',
})
export class ContactDetailPanelComponent {
  readonly contact = input<Contact | null>(null);

  readonly editRequested = output<void>();
  readonly deleteRequested = output<void>();
}
