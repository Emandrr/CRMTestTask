import { Component, inject, OnInit } from '@angular/core';
import { ContactDeleteDialogComponent } from '../../components/contact-delete-dialog/contact-delete-dialog.component';
import { ContactDetailPanelComponent } from '../../components/contact-detail-panel/contact-detail-panel.component';
import { ContactFormDialogComponent } from '../../components/contact-form-dialog/contact-form-dialog.component';
import { ContactListComponent } from '../../components/contact-list/contact-list.component';
import { ContactsFacade } from '../../data-access/contacts.facade';
import { ContactPayload } from '../../data-access/contact.models';

@Component({
  selector: 'app-contacts-page',
  standalone: true,
  imports: [
    ContactListComponent,
    ContactDetailPanelComponent,
    ContactFormDialogComponent,
    ContactDeleteDialogComponent,
  ],
  templateUrl: './contacts-page.component.html',
  styleUrl: './contacts-page.component.scss',
})
export class ContactsPageComponent implements OnInit {
  readonly facade = inject(ContactsFacade);

  ngOnInit(): void {
    void this.facade.loadContacts();
  }

  onSave(payload: ContactPayload): void {
    void this.facade.saveContact(payload);
  }

  onDelete(): void {
    void this.facade.deleteSelected();
  }
}
