import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Contact, ContactFormMode, ContactPayload } from './contact.models';
import { ContactApiService } from './contact-api.service';

@Injectable({ providedIn: 'root' })
export class ContactsFacade {
  private readonly api = inject(ContactApiService);

  readonly contacts = signal<Contact[]>([]);
  readonly selectedId = signal<string | null>(null);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  readonly formOpen = signal(false);
  readonly formMode = signal<ContactFormMode>('create');
  readonly deleteOpen = signal(false);

  readonly selectedContact = computed(() => {
    const id = this.selectedId();
    return this.contacts().find((c) => c.id === id) ?? null;
  });

  readonly totalCount = computed(() => this.contacts().length);

  async loadContacts(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const page = await firstValueFrom(this.api.getPage(1, 100));
      this.contacts.set(page.items);
      this.ensureSelection();
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Не удалось загрузить контакты');
    } finally {
      this.loading.set(false);
    }
  }

  selectContact(id: string): void {
    this.selectedId.set(id);
  }

  openCreateForm(): void {
    this.formMode.set('create');
    this.formOpen.set(true);
  }

  openEditForm(): void {
    const selected = this.selectedContact();
    if (!selected) {
      return;
    }
    this.formMode.set('edit');
    this.formOpen.set(true);
  }

  closeForm(): void {
    this.formOpen.set(false);
  }

  openDeleteConfirm(): void {
    if (this.selectedContact()) {
      this.deleteOpen.set(true);
    }
  }

  closeDeleteConfirm(): void {
    this.deleteOpen.set(false);
  }

  async saveContact(payload: ContactPayload): Promise<boolean> {
    this.saving.set(true);
    this.error.set(null);
    try {
      if (this.formMode() === 'create') {
        const created = await firstValueFrom(this.api.create(payload));
        this.contacts.update((list) => [...list, created].sort(byName));
        this.selectedId.set(created.id);
      } else {
        const id = this.selectedId();
        if (!id) {
          return false;
        }
        const updated = await firstValueFrom(this.api.update(id, payload));
        this.contacts.update((list) =>
          list.map((c) => (c.id === updated.id ? updated : c)).sort(byName),
        );
      }
      this.formOpen.set(false);
      return true;
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Не удалось сохранить контакт');
      return false;
    } finally {
      this.saving.set(false);
    }
  }

  async deleteSelected(): Promise<boolean> {
    const id = this.selectedId();
    if (!id) {
      return false;
    }

    this.saving.set(true);
    this.error.set(null);
    try {
      await firstValueFrom(this.api.delete(id));
      const remaining = this.contacts().filter((c) => c.id !== id);
      this.contacts.set(remaining);
      this.deleteOpen.set(false);
      this.selectedId.set(remaining[0]?.id ?? null);
      return true;
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Не удалось удалить контакт');
      return false;
    } finally {
      this.saving.set(false);
    }
  }

  dismissError(): void {
    this.error.set(null);
  }

  private ensureSelection(): void {
    const list = this.contacts();
    const current = this.selectedId();
    if (!list.length) {
      this.selectedId.set(null);
      return;
    }
    if (!current || !list.some((c) => c.id === current)) {
      this.selectedId.set(list[0].id);
    }
  }
}

function byName(a: Contact, b: Contact): number {
  return a.name.localeCompare(b.name, 'ru');
}
