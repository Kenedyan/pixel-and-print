import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { MessageSquare, Mail, User, Clock, CheckCircle } from 'lucide-react';

export default function MensajesTab() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from('quotes')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setMessages(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();

    // Subscribe to new messages
    const channel = supabase
      .channel('schema-db-changes')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'quotes' }, (payload) => {
        setMessages((prev) => [payload.new, ...prev]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const markAsRead = async (id: string) => {
    const { error } = await supabase
      .from('quotes')
      .update({ status: 'read' })
      .eq('id', id);
    
    if (!error) {
      setMessages(messages.map(m => m.id === id ? { ...m, status: 'read' } : m));
    }
  };

  if (loading) return <div className="text-gray-400">Cargando mensajes...</div>;

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <MessageSquare className="text-neon-cyan" /> Bandeja de Entrada (Cotizaciones)
      </h2>
      
      {messages.length === 0 ? (
        <div className="text-center py-12 text-gray-500 border border-cyber-border border-dashed rounded-lg">
          No tienes mensajes nuevos.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`p-6 rounded-lg border ${msg.status === 'unread' ? 'border-neon-cyan bg-cyber-dark' : 'border-cyber-border bg-cyber-dark/50'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <User size={16} className="text-neon-cyan" /> {msg.name}
                  </h3>
                  <p className="text-sm text-gray-400 flex items-center gap-2 mt-1">
                    <Mail size={14} /> {msg.email}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-500 flex items-center gap-1 justify-end">
                    <Clock size={12} /> {new Date(msg.created_at).toLocaleDateString()}
                  </span>
                  {msg.status === 'unread' && (
                    <span className="inline-block mt-2 bg-neon-cyan text-cyber-dark text-xs font-bold px-2 py-1 rounded">
                      NUEVO
                    </span>
                  )}
                </div>
              </div>
              
              <div className="mb-4">
                <span className="text-xs font-bold text-neon-magenta uppercase tracking-wider">Servicio de interés:</span>
                <p className="text-white bg-black/30 p-2 rounded mt-1 border border-white/5">{msg.service}</p>
              </div>
              
              <div className="mb-6">
                <span className="text-xs font-bold text-neon-cyan uppercase tracking-wider">Mensaje / Idea:</span>
                <p className="text-gray-300 mt-1 whitespace-pre-wrap leading-relaxed">{msg.message}</p>
              </div>
              
              {msg.status === 'unread' && (
                <button 
                  onClick={() => markAsRead(msg.id)}
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors border border-cyber-border px-3 py-1 rounded"
                >
                  <CheckCircle size={14} /> Marcar como Leído
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
