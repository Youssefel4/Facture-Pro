
export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

export interface Client {
  name: string;
  address: string;
  email: string;
}

export interface Company {
  name: string;
  address: string;
  logo: string | null;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  company: Company;
  client: Client;
  items: LineItem[];
  taxRate: number;
  notes: string;
}

export type Language = "en" | "fr" | "ar";
   