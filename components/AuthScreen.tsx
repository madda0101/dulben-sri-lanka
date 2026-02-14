
import React, { useState } from 'react';

interface Props {
  onLogin: (user: { name: string; role: string }) => void;
}

const AuthScreen: React.FC<Props> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<{ name: string; role: string; icon: string } | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const roles = [
    { name: 'Administrator', role: 'Admin', desc: 'Full system control, inventory & reports', icon: '👤' },
    { name: 'Operations Manager', role: 'Manager', desc: 'Monitor stock and daily operations', icon: '🛠️' },
    { name: 'Sales Cashier', role: 'Cashier', desc: 'Quick checkout & sales processing', icon: '📠' },
  ];

  const handleRoleSelect = (roleObj: typeof roles[0]) => {
    if (roleObj.role === 'Cashier') {
      onLogin({ name: roleObj.name, role: roleObj.role });
    } else {
      setSelectedRole(roleObj);
      setPassword('');
      setError('');
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1234') {
      if (selectedRole) {
        onLogin({ name: selectedRole.name, role: selectedRole.role });
      }
    } else {
      setError('වැරදි මුරපදයක් (Invalid Password). නැවත උත්සාහ කරන්න.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl grid md:grid-cols-2 bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-200">
        <div className="bg-slate-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div>
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl font-bold mb-8 shadow-xl shadow-blue-500/20">D</div>
            <h1 className="text-4xl font-extrabold mb-4 leading-tight">Dulben Sri Lanka</h1>
            <p className="text-slate-400 text-lg">Professional retail management with advanced inventory controls and comprehensive sales reporting for spices.</p>
          </div>
          <div className="text-slate-500 text-xs font-medium uppercase tracking-widest">
            V 2.5.0 • Standard Edition
          </div>
        </div>
        
        <div className="p-12 flex flex-col justify-center">
          {!selectedRole ? (
            <>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome Back</h2>
              <p className="text-slate-500 mb-8">Select your profile to continue</p>
              <div className="space-y-3">
                {roles.map((r) => (
                  <button
                    key={r.role}
                    onClick={() => handleRoleSelect(r)}
                    className="w-full group p-5 border border-slate-200 rounded-2xl text-left transition-all hover:border-blue-600 hover:bg-blue-50/50 flex items-center space-x-4"
                  >
                    <div className="text-2xl bg-slate-50 p-3 rounded-xl group-hover:bg-white transition-colors">{r.icon}</div>
                    <div>
                      <h3 className="font-bold text-slate-800">{r.role}</h3>
                      <p className="text-xs text-slate-500">{r.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <button 
                onClick={() => setSelectedRole(null)}
                className="mb-6 text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-2"
              >
                <span>←</span> <span>Back to profiles</span>
              </button>
              <div className="flex items-center space-x-4 mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-3xl">{selectedRole.icon}</div>
                <div>
                  <h3 className="font-bold text-slate-800">{selectedRole.role}</h3>
                  <p className="text-xs text-slate-500">Security Verification Required</p>
                </div>
              </div>
              
              <form onSubmit={handleVerify} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Password (මුරපදය)</label>
                  <input 
                    autoFocus
                    type="password"
                    placeholder="Enter 4-digit code"
                    className={`w-full p-4 border rounded-2xl outline-none focus:ring-4 transition-all text-center text-2xl tracking-widest font-bold ${
                      error ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-blue-100'
                    }`}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                  />
                  {error && <p className="mt-2 text-sm text-red-500 font-medium text-center">{error}</p>}
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all active:scale-[0.98]"
                >
                  Verify & Login
                </button>
              </form>
            </div>
          )}
          
          <p className="mt-10 text-center text-slate-400 text-xs">
            Dulben Smart Solutions • Secure Login
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
