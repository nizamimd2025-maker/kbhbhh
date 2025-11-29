import React, { useMemo } from 'react';
import { CartItem } from '../types';

interface CartViewProps {
  cart: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

export const CartView: React.FC<CartViewProps> = ({ cart, onRemove, onUpdateQuantity, onCheckout }) => {
  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-24 h-24 bg-gold-50 rounded-full flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-10 h-10 text-gold-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-serif text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Discover our exclusive collection of fragrances.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-serif text-gray-900 mb-12 text-center">Shopping Cart</h2>
      
      <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
        <ul className="divide-y divide-gray-100">
          {cart.map((item) => (
            <li key={item.id} className="flex flex-col sm:flex-row items-center py-6 px-4 sm:px-6 hover:bg-gray-50 transition-colors">
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-4 sm:ml-6 sm:mt-0 flex flex-1 flex-col text-center sm:text-left">
                <div className="flex justify-between">
                  <h3 className="text-lg font-medium text-gray-900 font-serif">
                    {item.name}
                  </h3>
                  <p className="ml-4 text-lg font-medium text-gray-900 hidden sm:block">
                    {(item.price * item.quantity).toFixed(3)} OMR
                  </p>
                </div>
                <p className="mt-1 text-sm text-gray-500">{item.price.toFixed(3)} OMR each</p>
                
                <div className="flex items-center justify-center sm:justify-between mt-4">
                  <div className="flex items-center border border-gray-300 rounded-sm">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="px-3 py-1 hover:bg-gray-100 text-gray-600"
                    >-</button>
                    <span className="px-3 py-1 text-gray-900 min-w-[2rem] text-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="px-3 py-1 hover:bg-gray-100 text-gray-600"
                    >+</button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="ml-4 text-sm font-medium text-red-500 hover:text-red-700 underline"
                  >
                    Remove
                  </button>
                </div>
                <p className="mt-2 text-lg font-medium text-gray-900 sm:hidden">
                    {(item.price * item.quantity).toFixed(3)} OMR
                  </p>
              </div>
            </li>
          ))}
        </ul>
        
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-6 sm:px-6">
          <div className="flex justify-between text-xl font-medium text-gray-900 font-serif">
            <p>Subtotal</p>
            <p>{total.toFixed(3)} OMR</p>
          </div>
          <p className="mt-1 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
          <div className="mt-6">
            <button
              onClick={onCheckout}
              className="w-full flex items-center justify-center bg-gold-500 px-6 py-4 text-base font-medium text-white shadow-sm hover:bg-gold-600 transition-colors uppercase tracking-widest"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};