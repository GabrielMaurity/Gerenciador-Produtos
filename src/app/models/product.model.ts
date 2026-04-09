export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type PaymentMethod = 'credit' | 'debit' | 'pix';

export interface CheckoutFormData {
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
  pixKey: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ProductDraft = Omit<Product, 'id'>;

export interface DeleteProductTarget {
  id: string;
  name: string;
}
