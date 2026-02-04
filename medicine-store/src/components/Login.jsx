import { useState } from 'react';
import { Lock, Pill, ShieldCheck } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  // SET YOUR IMAGE URL HERE
  const bgImage = "https://plus.unsplash.com/premium_photo-1661769786626-8025c37907ae?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBoYXJtYWN5fGVufDB8fDB8fHww";

  const handleSubmit = (e) => {
    e.preventDefault();
    // Default Access Key: admin123
    if (password === "admin123") {
      onLoginSuccess();
    } else {
      setError(true);
      setPassword("");
      // Visual feedback: clear error after 2 seconds
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-6 relative bg-cover bg-center font-sans"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* 1. Glassmorphism Overlay */}
      <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-md"></div>

      {/* 2. Login Card */}
      <div className="relative bg-white/90 w-full max-w-md rounded-[3rem] shadow-2xl p-10 md:p-14 backdrop-blur-xl border border-white/20">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="bg-blue-600 p-5 rounded-3xl mb-6 shadow-xl shadow-blue-200">
            <Pill className="text-white" size={48} />
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">MediFlow</h1>
          <p className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">
            Professional Pharmacy Terminal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
              Security Access Key
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-12 pr-4 py-4 bg-white/50 border-2 rounded-2xl focus:outline-none transition-all font-mono text-lg ${
                  error 
                  ? 'border-red-500 bg-red-50 animate-bounce' 
                  : 'border-gray-100 focus:border-blue-500 shadow-inner'
                }`}
              />
            </div>
            {error && (
              <p className="text-red-500 text-[10px] font-bold text-center mt-2 uppercase tracking-widest animate-pulse">
                Access Denied • Check Password
              </p>
            )}
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95 flex items-center justify-center gap-3 group"
          >
            <ShieldCheck size={24} className="group-hover:scale-110 transition-transform" />
            Unlock Terminal
          </button>
        </form>

        <div className="mt-12 pt-6 border-t border-gray-100/50 text-center">
          <p className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.3em]">
            System v1.0.4 • Centralized Inventory
          </p>
        </div>
      </div>
    </div>
  );
}