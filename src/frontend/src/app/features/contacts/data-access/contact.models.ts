export interface Contact {
  id: string;
  name: string;
  mobilePhone: string;
  jobTitle: string;
  birthDate: string;
}

export interface ContactPayload {
  name: string;
  mobilePhone: string;
  jobTitle: string;
  birthDate: string;
}

export interface PagedContacts {
  items: Contact[];
  totalItems: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export type ContactFormMode = 'create' | 'edit';
