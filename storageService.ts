import { Product, CartItem } from '../types';

const PRODUCTS_KEY = 'lumiere_products';
const CART_KEY = 'lumiere_cart';

// Start empty as requested
const INITIAL_PRODUCTS: Product[] = [];

export const getProducts = (): Product[] => {
  try {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    return INITIAL_PRODUCTS;
  } catch (e) {
    console.error("Failed to load products", e);
    return [];
  }
};

export const saveProducts = (products: Product[]): void => {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  } catch (e) {
    console.error("Failed to save products (likely quota exceeded for images)", e);
    alert("Storage full! Try using smaller images.");
  }
};

export const getCart = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
};

export const saveCart = (cart: CartItem[]): void => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};