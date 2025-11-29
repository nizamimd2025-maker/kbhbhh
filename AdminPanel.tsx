import React, { useState } from 'react';
import { Product } from '../types';
import { fileToBase64 } from '../services/storageService';
import { generateProductDescription } from '../services/geminiService';

interface AdminPanelProps {
  isAuthenticated: boolean;
  onLogin: (password: string) => boolean;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  isAuthenticated, 
  onLogin, 
  products, 
  onAddProduct,
  onDeleteProduct 
}) => {
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  // New Product Form State
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newImage, setNewImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLogin(password)) {
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const base64 = await fileToBase64(e.target.files[0]);
        setNewImage(base64);
      } catch (err) {
        console.error(err);
        alert("Failed to upload image.");
      }
    }
  };

  const handleGenerateDescription = async () => {
    if (!newName) {
      alert("Please enter a product name first.");
      return;
    }
    setIsGenerating(true);
    const desc = await generateProductDescription(newName);
    setNewDescription(desc);
    setIsGenerating(false);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice || !newImage) {
      alert("Please fill in all required fields: Name, Price, and Photo.");
      return;
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name: newName,
      price: parseFloat(newPrice),
      image: newImage,
      description: newDescription || "A luxury fragrance.",
    };

    onAddProduct(newProduct);
    
    // Reset form
    setNewName('');
    setNewPrice('');
    setNewDescription('');
    setNewImage(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <form onSubmit={handleLogin} className="w-full max-w-md bg-white p-8 shadow-lg border border-gray-100 rounded-lg">
          <h2 className="text-2xl font-serif text-center mb-6 text-gray-900">Admin Area</h2>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">Admin Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold-400"
              placeholder="Enter password"
            />
            {loginError && <p className="text-red-500 text-xs italic mt-2">Incorrect password.</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-gray-900 text-white font-bold py-2 px-4 rounded hover:bg-gray-800 transition-colors"
          >
            Access Admin
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-serif text-gray-900 mb-8 pb-4 border-b border-gray-200">Admin Dashboard</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Add Product Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 shadow-sm border border-gold-100 rounded-lg sticky top-24">
            <h3 className="text-xl font-serif mb-4 text-gold-600">Add New Product</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Product Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-gold-500 focus:border-gold-500"
                  placeholder="e.g. Royal Musk"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Price (OMR)</label>
                <input
                  type="number"
                  step="0.001"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-gold-500 focus:border-gold-500"
                  placeholder="e.g. 15.000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Product Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gold-50 file:text-gold-700 hover:file:bg-gold-100"
                />
                {newImage && (
                  <div className="mt-2 h-20 w-20 rounded overflow-hidden border border-gray-200">
                    <img src={newImage} alt="Preview" className="h-full w-full object-cover" />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Description (Optional)</label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  rows={3}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-gold-500 focus:border-gold-500 text-sm"
                  placeholder="Brief description..."
                />
                <button
                  type="button"
                  onClick={handleGenerateDescription}
                  disabled={isGenerating || !newName}
                  className="mt-2 w-full text-xs bg-indigo-50 text-indigo-700 px-3 py-2 rounded border border-indigo-200 hover:bg-indigo-100"
                >
                  {isGenerating ? "Generating..." : "Auto-Generate Description (AI)"}
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-gold-500 text-white font-bold py-3 px-4 rounded shadow hover:bg-gold-600 transition-colors uppercase tracking-widest mt-4"
              >
                Save Product
              </button>
            </form>
          </div>
        </div>

        {/* Product List */}
        <div className="lg:col-span-2">
          <h3 className="text-xl font-serif mb-4 text-gray-800">Product List</h3>
          <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price (OMR)</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="h-12 w-12 flex-shrink-0">
                        <img className="h-12 w-12 rounded object-cover" src={product.image} alt="" />
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{product.price.toFixed(3)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button 
                        onClick={() => onDeleteProduct(product.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500 text-sm">
                      No products found. Add one on the left.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};