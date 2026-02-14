
import React, { useState, useEffect } from 'react';
import { View, Product, CartItem, Sale } from './types';
import Sidebar from './components/Sidebar';
import POSView from './components/POSView';
import InventoryView from './components/InventoryView';
import ReportsView from './components/ReportsView';
import DashboardView from './components/DashboardView';
import AuthScreen from './components/AuthScreen';

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Chili Powder (කුඩු මිරිස්)', price: 350, category: 'Spices', weight: '100g', stock: 50, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80', barcode: '880123456001' },
  { id: '2', name: 'Chili Pieces (කෑලි මිරිස්)', price: 380, category: 'Spices', weight: '100g', stock: 40, image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=400&q=80', barcode: '880123456002' },
  { id: '3', name: 'Curry Powder (අමු තුනපහ)', price: 300, category: 'Spices', weight: '100g', stock: 60, image: 'https://images.unsplash.com/photo-1599940859674-a7fef639ea15?auto=format&fit=crop&w=400&q=80', barcode: '880123456003' },
  { id: '4', name: 'Roasted Curry Powder (බැදපු තුනපහ)', price: 400, category: 'Spices', weight: '100g', stock: 45, image: 'https://images.unsplash.com/photo-1599940859674-a7fef639ea15?auto=format&fit=crop&w=400&q=80', barcode: '880123456004' },
  { id: '5', name: 'Turmeric Powder (කහ කුඩු)', price: 450, category: 'Spices', weight: '100g', stock: 30, image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80', barcode: '880123456005' },
  { id: '6', name: 'Pepper Powder (ගම්මිරිස් කුඩු)', price: 550, category: 'Spices', weight: '100g', stock: 35, image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=400&q=80', barcode: '880123456006' },
];

const App: React.FC = () => {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [currentView, setCurrentView] = useState<View>(View.POS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);

  useEffect(() => {
    const savedSales = localStorage.getItem('dulben_sales');
    if (savedSales) setSales(JSON.parse(savedSales));
    const savedProducts = localStorage.getItem('dulben_products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dulben_sales', JSON.stringify(sales));
    localStorage.setItem('dulben_products', JSON.stringify(products));
  }, [sales, products]);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      alert(`${product.name} තොග අවසන් (Out of stock)`);
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setProducts(prev => prev.map(p => 
      p.id === product.id ? { ...p, stock: p.stock - 1 } : p
    ));
  };

  const removeFromCart = (productId: string) => {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    setCart(prev => prev.filter(i => i.id !== productId));
    setProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, stock: p.stock + item.quantity } : p
    ));
  };

  const checkout = (paymentMethod: Sale['paymentMethod']) => {
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const newSale: Sale = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      timestamp: Date.now(),
      items: [...cart],
      total,
      paymentMethod
    };
    setSales(prev => [...prev, newSale]);
    setCart([]);
    alert(`ගනුදෙනුව සාර්ථකයි! (Transaction Successful)\nමුළු මුදල: Rs.${total.toLocaleString()}`);
  };

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  if (!user) return <AuthScreen onLogin={setUser} />;

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        role={user.role} 
        userName={user.name}
        onLogout={() => setUser(null)}
      />
      <main className="flex-1 overflow-y-auto bg-slate-50 p-6">
        {currentView === View.POS && (
          <POSView 
            products={products} 
            cart={cart} 
            onAddToCart={addToCart} 
            onRemoveFromCart={removeFromCart}
            onCheckout={checkout}
          />
        )}
        {currentView === View.INVENTORY && (
          <InventoryView 
            products={products} 
            onAddProduct={addProduct}
            onUpdateProduct={updateProduct}
            onDeleteProduct={deleteProduct}
          />
        )}
        {currentView === View.REPORTS && (
          <ReportsView sales={sales} />
        )}
        {currentView === View.DASHBOARD && (
          <DashboardView sales={sales} products={products} />
        )}
      </main>
    </div>
  );
};

export default App;
