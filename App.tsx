import React, { useState, useEffect } from 'react';
import { Product, CartItem, ViewState } from './types';
import { getProducts, saveProducts, getCart, saveCart } from './services/storageService';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { CartView } from './components/CartView';
import { AdminPanel } from './components/AdminPanel';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAdminAuth, setIsAdminAuth] = useState(false);

  // Initialize data
  useEffect(() => {
    setProducts(getProducts());
    setCart(getCart());
  }, []);

  // Persist cart changes
  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  // Persist product changes
  useEffect(() => {
    saveProducts(products);
  }, [products]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    alert("Added to cart");
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const clearCart = () => {
    alert("Demo Mode — No real payment processed.");
    setCart([]);
    setCurrentView(ViewState.HOME);
  };

  const handleAdminLogin = (password: string) => {
    if (password === '12345') {
      setIsAdminAuth(true);
      return true;
    }
    return false;
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const deleteProduct = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar cartCount={cartCount} setView={setCurrentView} currentView={currentView} />

      <main className="flex-grow">
        {currentView === ViewState.HOME && (
          <>
            {/* Hero Section */}
            <div className="relative bg-gray-900 text-white py-24 px-4 sm:px-6 lg:px-8 mb-12">
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1615160868202-0498b3f11d13?q=80&w=2000&auto=format&fit=crop"
                  alt="Perfume background"
                  className="w-full h-full object-cover opacity-50"
                />
              </div>
              <div className="relative max-w-7xl mx-auto text-center">
                <h1 className="text-4xl sm:text-6xl font-serif tracking-tight mb-4 text-gold-200">
                  Lumière Parfumerie
                </h1>
                <p className="text-lg sm:text-xl max-w-2xl mx-auto text-gray-300 font-light">
                  Exquisite scents for the discerning soul.
                </p>
              </div>
            </div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
              {products.length === 0 ? (
                <div className="text-center py-20">
                   <p className="text-2xl text-gray-400 font-serif">No products yet. Please check back soon.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8">
                  {products.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={addToCart} 
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {currentView === ViewState.CART && (
          <CartView 
            cart={cart}
            onRemove={removeFromCart}
            onUpdateQuantity={updateCartQuantity}
            onCheckout={clearCart}
          />
        )}

        {currentView === ViewState.ADMIN && (
          <AdminPanel 
            isAuthenticated={isAdminAuth}
            onLogin={handleAdminLogin}
            products={products}
            onAddProduct={addProduct}
            onDeleteProduct={deleteProduct}
          />
        )}
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8">
          <p className="mt-8 text-center text-base text-gray-400 font-serif">
            &copy; 2024 Lumière Parfumerie. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;