import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Contact } from '../../data-access/contact.models';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss',
})
export class ContactListComponent {
  readonly contacts = input.required<Contact[]>();
  readonly selectedId = input<string | null>(null);
  readonly loading = input(false);

  readonly contactSelected = output<string>();

  initials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) {
      return '?';
    }
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
}
