
import React from 'react';
import { Sale, Product } from '../types';

interface Props {
  sales: Sale[];
  products: Product[];
}

const DashboardView: React.FC<Props> = ({ sales, products }) => {
  // Manual statistics logic
  const topSellingProduct = products.map(p => {
    const totalSold = sales.reduce((acc, s) => {
      const item = s.items.find(i => i.id === p.id);
      return acc + (item ? item.quantity : 0);
    }, 0);
    return { ...p, totalSold };
  }).sort((a, b) => b.totalSold - a.totalSold)[0];

  const categoryPerformance = products.reduce((acc: any, p) => {
    const soldForProd = sales.reduce((sAcc, s) => {
      const item = s.items.find(i => i.id === p.id);
      return sAcc + (item ? item.quantity * item.price : 0);
    }, 0);
    acc[p.category] = (acc[p.category] || 0) + soldForProd;
    return acc;
  }, {});

  const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header>
        <h2 className="text-3xl font-extrabold text-slate-900">Performance Analytics</h2>
        <p className="text-slate-500">Real-time business performance overview</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6 text-slate-800">Category Sales Distribution</h3>
          <div className="space-y-6">
            {Object.entries(categoryPerformance).map(([cat, amount]: [any, any]) => (
              <div key={cat}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-slate-700">{cat}</span>
                  <span className="text-slate-500">Rs.{amount.toLocaleString()}</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full" 
                    style={{ width: `${totalRevenue > 0 ? (amount / totalRevenue) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-600 p-8 rounded-[2rem] text-white flex flex-col justify-between shadow-xl shadow-blue-100">
          <div>
            <span className="text-blue-200 text-sm font-bold uppercase tracking-wider">Top Performing Item</span>
            <h3 className="text-2xl font-bold mt-2">{topSellingProduct?.name || 'No data yet'}</h3>
            <p className="text-blue-100 mt-1 opacity-80">{topSellingProduct?.totalSold || 0} units sold in this period</p>
          </div>
          <div className="mt-8 pt-8 border-t border-white/20">
            <p className="text-xs text-blue-200">Recommendation</p>
            <p className="text-sm font-medium mt-1">Consider increasing stock levels for this item based on high turnover rate.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase">Low Stock Alerts</p>
          <p className="text-2xl font-bold text-red-500 mt-1">{products.filter(p => p.stock < 10).length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase">Active Inventory Value</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">Rs.{products.reduce((acc, p) => acc + (p.price * p.stock), 0).toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase">Average Order Value</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">Rs.{sales.length > 0 ? (totalRevenue / sales.length).toFixed(0).toLocaleString() : 0}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase">System Uptime</p>
          <p className="text-2xl font-bold text-emerald-500 mt-1">100%</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
