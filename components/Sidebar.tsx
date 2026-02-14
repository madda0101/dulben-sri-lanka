
import React from 'react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  role: string;
  userName: string;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, role, userName, onLogout }) => {
  const menuItems = [
    { view: View.POS, label: 'POS Terminal', icon: '🛒', roles: ['Admin', 'Cashier', 'Manager'] },
    { view: View.INVENTORY, label: 'Inventory', icon: '📦', roles: ['Admin', 'Manager'] },
    { view: View.REPORTS, label: 'Sales Reports', icon: '📊', roles: ['Admin', 'Manager'] },
    { view: View.DASHBOARD, label: 'Analytics', icon: '📈', roles: ['Admin', 'Manager'] },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">D</div>
        <h1 className="text-xl font-bold tracking-tight">Dulben Sri Lanka</h1>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.filter(item => item.roles.includes(role)).map((item) => (
          <button
            key={item.view}
            onClick={() => setCurrentView(item.view)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              currentView === item.view 
              ? 'bg-blue-600 text-white shadow-lg' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 bg-slate-950/50 border-t border-slate-800">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
            {userName[0]}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{userName}</p>
            <p className="text-xs text-slate-500">{role}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full py-2 px-4 rounded-lg bg-slate-800 hover:bg-red-600 transition-colors text-sm font-medium"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
