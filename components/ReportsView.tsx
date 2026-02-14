
import React from 'react';
import { Sale } from '../types';

interface Props {
  sales: Sale[];
}

const ReportsView: React.FC<Props> = ({ sales }) => {
  const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);
  const totalItems = sales.reduce((acc, s) => acc + s.items.reduce((iAcc, item) => iAcc + item.quantity, 0), 0);
  const avgSale = sales.length > 0 ? totalRevenue / sales.length : 0;

  // Group by payment method
  const byMethod = sales.reduce((acc: any, s) => {
    acc[s.paymentMethod] = (acc[s.paymentMethod] || 0) + s.total;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium mb-1">Total Revenue</p>
          <h3 className="text-3xl font-bold text-slate-800">Rs.{totalRevenue.toLocaleString()}</h3>
          <div className="mt-2 text-emerald-600 text-xs font-bold">↑ 12% from yesterday</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium mb-1">Total Orders</p>
          <h3 className="text-3xl font-bold text-slate-800">{sales.length}</h3>
          <div className="mt-2 text-slate-400 text-xs font-bold">Completed orders</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium mb-1">Items Sold</p>
          <h3 className="text-3xl font-bold text-slate-800">{totalItems}</h3>
          <div className="mt-2 text-slate-400 text-xs font-bold">Units across all cats</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium mb-1">Avg. Transaction</p>
          <h3 className="text-3xl font-bold text-slate-800">Rs.{avgSale.toFixed(0)}</h3>
          <div className="mt-2 text-slate-400 text-xs font-bold">Per customer ticket</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Payment Methods</h3>
          <div className="space-y-4">
            {Object.entries(byMethod).map(([method, total]: [any, any]) => (
              <div key={method} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-700 uppercase">{method}</span>
                  <span className="font-bold text-slate-800">Rs.{total.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${(total / totalRevenue) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
            {Object.keys(byMethod).length === 0 && <p className="text-slate-400 italic">No sales data yet.</p>}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Recent Transactions</h3>
          <div className="space-y-4">
            {sales.slice(-5).reverse().map(sale => (
              <div key={sale.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                <div>
                  <p className="font-bold text-slate-800">#{sale.id}</p>
                  <p className="text-xs text-slate-500">{new Date(sale.timestamp).toLocaleTimeString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-indigo-600">Rs.{sale.total.toLocaleString()}</p>
                  <p className="text-xs uppercase font-bold text-slate-400">{sale.paymentMethod}</p>
                </div>
              </div>
            ))}
            {sales.length === 0 && <p className="text-slate-400 italic">Transactions will appear here.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsView;
