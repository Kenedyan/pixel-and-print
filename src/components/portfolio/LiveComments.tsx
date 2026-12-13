"use client";

import { useState, useEffect } from 'react';
import { Heart, MessageSquare, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function LiveComments({ projectId, initialLikes }: { projectId: string, initialLikes: number }) {
  const [likes, setLikes] = useState(initialLikes);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    // Cargar comentarios iniciales
    const fetchComments = async () => {
      const { data } = await supabase
        .from('comments')
        .select('*')
        .eq('project_id', projectId)
        .order('created_at', { ascending: false });
        
      if (data) setComments(data);
    };
    
    fetchComments();

    // Escuchar nuevos comentarios en tiempo real
    const channelComments = supabase.channel(`comments-${projectId}`)
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'comments',
        filter: `project_id=eq.${projectId}`
      }, payload => {
        setComments(prev => [payload.new, ...prev]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channelComments);
    };
  }, [projectId]);

  const handleLike = async () => {
    if (hasLiked) return; // Solo permitir un like por sesión por simplicidad
    
    setHasLiked(true);
    const newLikes = likes + 1;
    setLikes(newLikes);
    
    // Actualizar en base de datos
    await supabase
      .from('projects')
      .update({ likes_count: newLikes })
      .eq('id', projectId);
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const textToSend = newComment;
    setNewComment('');

    await supabase
      .from('comments')
      .insert([
        { project_id: projectId, text: textToSend }
      ]);
  };

  return (
    <div className="bg-cyber-dark/80 p-4 rounded-lg border border-cyber-border mt-4">
      {/* Reactions Bar */}
      <div className="flex items-center gap-6 mb-4 pb-4 border-b border-cyber-border">
        <button 
          onClick={handleLike}
          className={`flex items-center gap-2 transition-colors ${hasLiked ? 'text-neon-magenta text-glow-magenta' : 'text-gray-400 hover:text-neon-magenta'}`}
        >
          <Heart fill={hasLiked ? 'currentColor' : 'none'} size={20} />
          <span className="font-bold text-sm">{likes} Me gusta</span>
        </button>
        <div className="flex items-center gap-2 text-gray-400">
          <MessageSquare size={20} />
          <span className="font-bold text-sm">{comments.length} Comentarios</span>
        </div>
      </div>

      {/* Live Feed */}
      <div className="space-y-3 mb-4 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
        {comments.map(c => (
          <div key={c.id} className="bg-black/40 p-3 rounded border border-cyber-border/30">
            <p className="text-sm text-gray-300">{c.text}</p>
            <span className="text-[10px] text-neon-cyan mt-1 block opacity-70">
              {new Date(c.created_at).toLocaleDateString()} {new Date(c.created_at).toLocaleTimeString()}
            </span>
          </div>
        ))}
        {comments.length === 0 && <p className="text-xs text-gray-500 text-center">Sé el primero en comentar.</p>}
      </div>

      {/* Input */}
      <form onSubmit={handleComment} className="relative">
        <input 
          type="text" 
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Escribe un comentario..." 
          className="w-full bg-black/50 border border-cyber-border text-white px-4 py-2 pr-10 text-sm rounded outline-none focus:border-neon-cyan transition-colors"
        />
        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-neon-cyan hover:text-white transition-colors">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
