
import React, { useState, useRef, useEffect } from 'react';
import { Product, CartItem, Sale } from '../types';

interface POSProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (p: Product) => void;
  onRemoveFromCart: (id: string) => void;
  onCheckout: (method: Sale['paymentMethod']) => void;
}

const POSView: React.FC<POSProps> = ({ products, cart, onAddToCart, onRemoveFromCart, onCheckout }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showCheckout, setShowCheckout] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  const filteredProducts = products.filter(p => 
    (category === 'All' || p.category === category) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || (p.barcode && p.barcode.includes(search)))
  );

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Focus search input on mount and after successful scan
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const barcodeMatch = products.find(p => p.barcode === search);
      if (barcodeMatch) {
        onAddToCart(barcodeMatch);
        setSearch(''); // Clear search for next scan
      } else if (filteredProducts.length === 1) {
        onAddToCart(filteredProducts[0]);
        setSearch('');
      }
    }
  };

  return (
    <div className="flex h-full space-x-6">
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Sales Terminal</h2>
          <div className="flex space-x-3">
            <div className="relative">
              <input 
                ref={searchInputRef}
                type="text" 
                placeholder="Scan Barcode or Search..." 
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none w-80 font-medium"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearchKeyPress}
              />
              <span className="absolute left-3 top-2.5 text-slate-400 text-lg">🔍</span>
              {search && (
                <button 
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-2.5 text-slate-300 hover:text-slate-500"
                >
                  ✕
                </button>
              )}
            </div>
            <select 
              className="bg-white border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pr-2 pb-6">
          {filteredProducts.map(p => (
            <button
              key={p.id}
              onClick={() => {
                onAddToCart(p);
                searchInputRef.current?.focus();
              }}
              disabled={p.stock <= 0}
              className={`group relative bg-white border border-slate-200 rounded-2xl p-3 text-left transition-all hover:shadow-lg hover:border-indigo-200 ${p.stock <= 0 ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <div className="aspect-square rounded-xl overflow-hidden mb-3 bg-slate-100">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
                  <div className="bg-black/70 text-white px-2 py-1 rounded-lg text-[10px] font-bold">
                    {p.weight}
                  </div>
                  {p.barcode && (
                     <div className="bg-blue-600/90 text-white px-2 py-1 rounded-lg text-[8px] font-mono tracking-tighter">
                      {p.barcode}
                    </div>
                  )}
                </div>
              </div>
              <h3 className="font-semibold text-slate-800 truncate mb-1">{p.name}</h3>
              <p className="text-sm text-slate-500 mb-2">{p.category}</p>
              <div className="flex items-center justify-between">
                <span className="text-indigo-600 font-bold">Rs.{p.price.toFixed(2)}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.stock < 10 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  {p.stock} in stock
                </span>
              </div>
            </button>
          ))}
          {filteredProducts.length === 0 && (
             <div className="col-span-full py-20 text-center text-slate-400">
              <span className="text-4xl block mb-2">🔎</span>
              <p>ගැලපෙන අයිතම හමු නොවීය (No matching items)</p>
            </div>
          )}
        </div>
      </div>

      <div className="w-96 bg-white border border-slate-200 rounded-3xl flex flex-col shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">Current Order</h3>
          <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold">
            {cart.reduce((a, b) => a + b.quantity, 0)} Items
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
              <span className="text-4xl">🛒</span>
              <p>Cart is empty</p>
              <p className="text-xs text-slate-300">Scan barcode to add</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex items-center justify-between group p-2 hover:bg-slate-50 rounded-xl transition-colors">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate text-slate-800">
                      {item.name} <span className="text-indigo-600 text-[10px]">({item.weight})</span>
                    </p>
                    <p className="text-xs text-slate-500">{item.quantity} x Rs.{item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <p className="text-sm font-bold text-slate-800">Rs.{(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => onRemoveFromCart(item.id)} className="text-slate-300 hover:text-red-500">✕</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span>Rs.{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Tax (0%)</span>
              <span>Rs.0.00</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-slate-800 pt-2 border-t border-slate-200">
              <span>Total</span>
              <span>Rs.{subtotal.toFixed(2)}</span>
            </div>
          </div>

          <button 
            disabled={cart.length === 0}
            onClick={() => setShowCheckout(true)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-indigo-100 transition-all flex items-center justify-center space-x-2"
          >
            <span>Proceed to Checkout</span>
            <span>➔</span>
          </button>
        </div>
      </div>

      {showCheckout && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
            <h3 className="text-2xl font-bold mb-6 text-center text-slate-800">Select Payment Method</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { id: 'cash', label: 'Cash', icon: '💵' },
                { id: 'card', label: 'Card', icon: '💳' },
                { id: 'upi', label: 'Mobile Pay', icon: '📱' },
              ].map(method => (
                <button
                  key={method.id}
                  onClick={() => {
                    onCheckout(method.id as any);
                    setShowCheckout(false);
                    searchInputRef.current?.focus();
                  }}
                  className="p-6 border-2 border-slate-100 rounded-2xl hover:border-indigo-600 hover:bg-indigo-50 transition-all flex flex-col items-center space-y-3 group"
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform">{method.icon}</span>
                  <span className="font-bold text-slate-700">{method.label}</span>
                </button>
              ))}
            </div>
            <button 
              onClick={() => {
                setShowCheckout(false);
                searchInputRef.current?.focus();
              }}
              className="w-full text-slate-400 font-medium hover:text-slate-600"
            >
              Cancel Transaction
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default POSView;
