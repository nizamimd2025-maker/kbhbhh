import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative bg-white border border-gray-100 hover:border-gold-200 hover:shadow-xl transition-all duration-300 ease-in-out flex flex-col h-full">
      <div className="aspect-[3/4] w-full overflow-hidden bg-gray-50 relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </div>
      
      <div className="flex flex-col flex-1 p-6 text-center">
        <h3 className="font-serif text-lg text-gray-900 font-medium mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3 italic font-light line-clamp-2">
          {product.description || "A timeless fragrance."}
        </p>
        <div className="mt-auto">
          <p className="text-gold-500 font-semibold mb-4 text-lg">
            {product.price.toFixed(3)} OMR
          </p>
          <button
            onClick={() => onAddToCart(product)}
            className="w-full bg-white text-gray-900 border border-gray-900 px-4 py-2 text-sm uppercase tracking-wider hover:bg-black hover:text-white transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};