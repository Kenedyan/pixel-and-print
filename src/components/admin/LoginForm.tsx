"use client";

import { useState } from 'react';
import { Lock, User, ShieldAlert } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ 
        email, 
        password 
      });
      
      if (error) {
        throw new Error(error.message);
      }
      
      if (data.user) {
        window.location.href = '/admin/dashboard';
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="glass-panel p-8 rounded-xl w-full max-w-md relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-green"></div>
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading text-white tracking-widest uppercase flex items-center justify-center gap-3">
            <Lock className="text-neon-cyan" /> Secure Access
          </h1>
          <p className="text-gray-400 mt-2 text-sm font-sans">Panel de control administrativo</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded mb-6 flex items-center gap-2 text-sm">
            <ShieldAlert size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase tracking-widest">Identificación (Email)</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-cyber-dark/50 border border-cyber-border text-white pl-10 pr-4 py-3 rounded outline-none focus:border-neon-cyan transition-colors"
                placeholder="admin@dominio.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase tracking-widest">Código de Acceso (Password)</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-cyber-dark/50 border border-cyber-border text-white pl-10 pr-4 py-3 rounded outline-none focus:border-neon-cyan transition-colors"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-transparent border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-cyber-dark font-bold py-3 rounded transition-all tracking-widest flex items-center justify-center"
          >
            {loading ? 'AUTENTICANDO...' : 'INICIAR SESIÓN'}
          </button>
        </form>
      </div>
    </div>
  );
}
