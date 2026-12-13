"use client";

import { useEffect, useState } from "react";
import { Share2, Phone } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import LiveComments from "@/components/portfolio/LiveComments";

export default function Trabajos() {
  const [trabajos, setTrabajos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setTrabajos(data);
      setLoading(false);
    };
    
    fetchProjects();
    
    // Configurar realtime para proyectos
    const channel = supabase.channel('projects-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, payload => {
        if (payload.eventType === 'INSERT') {
          setTrabajos(prev => [payload.new, ...prev]);
        } else if (payload.eventType === 'UPDATE') {
          setTrabajos(prev => prev.map(p => p.id === payload.new.id ? payload.new : p));
        }
      })
      .subscribe();
      
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-heading font-bold mb-4 text-center text-glow-magenta text-neon-magenta">LO QUE HACEMOS</h1>
      <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">Explora nuestro portafolio de proyectos recientes subidos desde el panel administrativo.</p>
      
      {loading ? (
        <div className="text-center text-neon-cyan">Cargando proyectos...</div>
      ) : trabajos.length === 0 ? (
        <div className="text-center text-gray-400">Aún no hay proyectos publicados. Inicia sesión en /admin para subir el primero.</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {trabajos.map((t) => (
            <div key={t.id} className="glass-panel rounded-lg overflow-hidden flex flex-col group border border-cyber-border/50">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-cyber-dark/20 z-10 group-hover:bg-transparent transition-colors"></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.image_url} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold font-heading mb-2">{t.title}</h3>
                <p className="text-gray-400 text-sm mb-6">{t.description}</p>
                
                <div className="flex justify-end mb-4">
                  <Link href="https://wa.me/5211234567890" target="_blank" className="flex items-center gap-2 text-neon-green hover:text-white transition-colors text-sm font-bold bg-neon-green/10 px-3 py-1.5 rounded-sm">
                    <Phone size={16} /> Me interesa algo así
                  </Link>
                </div>
                
                {/* Sistema de Reacciones y Comentarios Real */}
                <LiveComments projectId={t.id} initialLikes={t.likes_count || 0} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
