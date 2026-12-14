"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { lockAdmin } from '@/lib/adminAccess';
import { LogOut, Plus, ImageIcon, MessageSquare, Settings, LayoutGrid } from 'lucide-react';
import TrabajosTab from './components/TrabajosTab';
import MensajesTab from './components/MensajesTab';
import ServiciosTab from './components/ServiciosTab';
import AjustesTab from './components/AjustesTab';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('trabajos');

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        lockAdmin();
        window.location.href = '/';
      } else {
        setUser(session.user);
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    lockAdmin();
    window.location.href = '/';
  };

  if (loading) return <div className="text-center py-20 text-neon-cyan">Verificando acceso...</div>;

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex justify-between items-center mb-8 border-b border-cyber-border pb-4">
        <h1 className="text-3xl font-heading text-white">
          Panel de Control <span className="text-neon-cyan">Admin</span>
        </h1>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors"
        >
          <LogOut size={18} /> Cerrar Sesión
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('trabajos')}
            className={`text-left px-4 py-3 rounded transition-all flex items-center gap-3 font-bold ${activeTab === 'trabajos' ? 'bg-neon-cyan/20 text-neon-cyan border-l-4 border-neon-cyan' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <LayoutGrid size={18} /> Trabajos
          </button>
          <button 
            onClick={() => setActiveTab('mensajes')}
            className={`text-left px-4 py-3 rounded transition-all flex items-center gap-3 font-bold ${activeTab === 'mensajes' ? 'bg-neon-cyan/20 text-neon-cyan border-l-4 border-neon-cyan' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <MessageSquare size={18} /> Mensajes
          </button>
          <button 
            onClick={() => setActiveTab('servicios')}
            className={`text-left px-4 py-3 rounded transition-all flex items-center gap-3 font-bold ${activeTab === 'servicios' ? 'bg-neon-cyan/20 text-neon-cyan border-l-4 border-neon-cyan' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <ImageIcon size={18} /> Galerías de Servicios
          </button>
          <button 
            onClick={() => setActiveTab('ajustes')}
            className={`text-left px-4 py-3 rounded transition-all flex items-center gap-3 font-bold ${activeTab === 'ajustes' ? 'bg-neon-cyan/20 text-neon-cyan border-l-4 border-neon-cyan' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <Settings size={18} /> Ajustes (Mapa)
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 glass-panel p-6 rounded-xl border border-cyber-border min-h-[500px]">
          {activeTab === 'trabajos' && <TrabajosTab />}
          {activeTab === 'mensajes' && <MensajesTab />}
          {activeTab === 'servicios' && <ServiciosTab />}
          {activeTab === 'ajustes' && <AjustesTab />}
        </div>
      </div>
    </div>
  );
}
