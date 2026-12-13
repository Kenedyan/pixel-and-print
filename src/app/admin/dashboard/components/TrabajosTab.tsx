import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Plus, Image as ImageIcon } from 'lucide-react';

export default function TrabajosTab() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [status, setStatus] = useState('');

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      setStatus('Error: Selecciona una imagen para el proyecto.');
      return;
    }
    
    setStatus('Subiendo imagen...');
    
    const fileExt = imageFile.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('projects')
      .upload(fileName, imageFile);

    if (uploadError) {
      setStatus(`Error subiendo imagen: ${uploadError.message}`);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('projects')
      .getPublicUrl(fileName);

    setStatus('Guardando proyecto en base de datos...');
    
    const { error: dbError } = await supabase
      .from('projects')
      .insert([
        { title, description, image_url: publicUrl }
      ]);
      
    if (dbError) {
      setStatus(`Error: ${dbError.message}`);
    } else {
      setStatus('¡Proyecto publicado con éxito!');
      setTitle('');
      setDescription('');
      setImageFile(null);
      
      const fileInput = document.getElementById('file-upload-trabajos') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
      setTimeout(() => setStatus(''), 4000);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Plus className="text-neon-cyan" /> Publicar Nuevo Trabajo
      </h2>
      
      {status && (
        <div className={`p-4 rounded mb-6 ${status.includes('Error') ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50'}`}>
          {status}
        </div>
      )}

      <form onSubmit={handleCreateProject} className="space-y-6">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Título del Proyecto</label>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-cyber-dark border border-cyber-border text-white px-4 py-3 rounded outline-none focus:border-neon-cyan transition-colors"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm text-gray-400 mb-2">Descripción Corta</label>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-cyber-dark border border-cyber-border text-white px-4 py-3 rounded outline-none focus:border-neon-cyan transition-colors"
            rows={3}
            required
          ></textarea>
        </div>
        
        <div>
          <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
            <ImageIcon size={16} /> Imagen del Proyecto
          </label>
          <input 
            id="file-upload-trabajos"
            type="file" 
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)}
            className="w-full bg-cyber-dark border border-cyber-border text-white px-4 py-3 rounded outline-none focus:border-neon-cyan transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-neon-cyan file:text-cyber-dark hover:file:bg-cyan-400"
            required
          />
        </div>
        
        <button 
          type="submit" 
          className="bg-neon-cyan text-cyber-dark font-bold px-8 py-3 rounded hover:bg-cyan-400 transition-colors"
        >
          Publicar Proyecto
        </button>
      </form>
    </div>
  );
}
