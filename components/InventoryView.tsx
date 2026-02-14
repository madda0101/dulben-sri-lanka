
import React, { useState, useRef } from 'react';
import { Product } from '../types';

interface Props {
  products: Product[];
  onAddProduct: (p: Omit<Product, 'id'>) => void;
  onUpdateProduct: (id: string, p: Partial<Product>) => void;
  onDeleteProduct: (id: string) => void;
}

const InventoryView: React.FC<Props> = ({ products, onAddProduct, onUpdateProduct, onDeleteProduct }) => {
  const [filter, setFilter] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(filter.toLowerCase()) || 
    p.barcode?.includes(filter)
  );

  const ProductModal = ({ product, onClose, onSave, title }: any) => {
    const [formData, setFormData] = useState<Omit<Product, 'id'>>(product || {
      name: '',
      category: 'Spices',
      price: 0,
      stock: 0,
      weight: '100g',
      barcode: '',
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=400&q=80'
    });

    const fileInputRef = useRef<HTMLInputElement>(null);

    const weightOptions = ['25g', '50g', '100g', '200g', '250g', '500g', '1kg'];

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData({ ...formData, image: reader.result as string });
        };
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl w-full max-w-lg p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-slate-800">{title}</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-2xl">✕</button>
          </div>
          
          <div className="flex justify-center mb-6">
            <div 
              className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-dashed border-slate-200 hover:border-blue-500 cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
            >
              <img src={formData.image} className="w-full h-full object-cover transition-opacity group-hover:opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-slate-600 font-bold text-xs text-center p-2">
                පින්තූරයක් එක් කරන්න
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                className="hidden" 
                accept="image/*"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Product Name (නම)</label>
              <input 
                type="text" 
                placeholder="e.g. Chili Powder"
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Barcode (බාර්කෝඩ්)</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Scan or type barcode"
                  className="w-full p-3 pl-10 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  value={formData.barcode}
                  onChange={e => setFormData({...formData, barcode: e.target.value})}
                />
                <span className="absolute left-3 top-3.5">🏷️</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Category (වර්ගය)</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Weight (බර)</label>
                <select 
                  className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.weight}
                  onChange={e => setFormData({...formData, weight: e.target.value})}
                >
                  {weightOptions.map(w => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Price (Rs.) (මිල)</label>
                <input 
                  type="number" 
                  className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Stock (තොගය)</label>
                <input 
                  type="number" 
                  className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.stock}
                  onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})}
                />
              </div>
            </div>
          </div>

          <div className="flex space-x-3 mt-8">
            <button onClick={onClose} className="flex-1 py-3 text-slate-500 font-bold hover:text-slate-700">Cancel</button>
            <button 
              onClick={() => onSave(formData)} 
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100"
            >
              Save Product
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Inventory Management</h2>
          <p className="text-slate-500">Manage products, stock levels and barcodes</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search by name or barcode..." 
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-72"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
            <span className="absolute left-3 top-2.5">🔍</span>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 flex items-center space-x-2 whitespace-nowrap"
          >
            <span>+</span>
            <span>Add Product</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold">
            <tr>
              <th className="px-8 py-4">Product</th>
              <th className="px-8 py-4">Barcode</th>
              <th className="px-8 py-4">Weight</th>
              <th className="px-8 py-4">Price</th>
              <th className="px-8 py-4">Stock</th>
              <th className="px-8 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-4">
                  <div className="flex items-center space-x-3">
                    <img src={p.image} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                    <div>
                      <div className="font-semibold text-slate-800">{p.name}</div>
                      <div className="text-[10px] text-slate-400">{p.category}</div>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-4">
                   <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">
                    {p.barcode || 'NO BARCODE'}
                  </span>
                </td>
                <td className="px-8 py-4 font-bold text-indigo-600">{p.weight}</td>
                <td className="px-8 py-4 font-medium text-slate-800">Rs.{p.price.toLocaleString()}</td>
                <td className="px-8 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    p.stock <= 5 ? 'bg-red-100 text-red-600' : 
                    p.stock <= 15 ? 'bg-orange-100 text-orange-600' : 
                    'bg-emerald-100 text-emerald-600'
                  }`}>
                    {p.stock} Units
                  </span>
                </td>
                <td className="px-8 py-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <button 
                      onClick={() => setEditingProduct(p)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                      title="Edit Product"
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => { if(confirm('Delete product?')) onDeleteProduct(p.id) }}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete Product"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isAdding && (
        <ProductModal 
          title="Add New Product"
          onClose={() => setIsAdding(false)}
          onSave={(data: any) => {
            onAddProduct(data);
            setIsAdding(false);
          }}
        />
      )}

      {editingProduct && (
        <ProductModal 
          title="Edit Product"
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={(data: any) => {
            onUpdateProduct(editingProduct.id, data);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default InventoryView;
