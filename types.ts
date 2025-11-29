export interface Product {
  id: string;
  name: string;
  price: number;
  image: string; // Base64 or URL
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum ViewState {
  HOME = 'HOME',
  CART = 'CART',
  ADMIN = 'ADMIN',
}

export interface AdminAuth {
  isAuthenticated: boolean;
}