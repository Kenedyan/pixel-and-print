import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Settings, Image as ImageIcon, MapPin } from 'lucide-react';

export default function AjustesTab() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [currentMapUrl, setCurrentMapUrl] = useState('/mapa-san-cristobal.jpg');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const fetchMap = async () => {
      const { data } = await supabase.from('map_settings').select('image_url').eq('id', 1).single();
      if (data?.image_url) {
        setCurrentMapUrl(data.image_url);
      }
    };
    fetchMap();
  }, []);

  const handleUpdateMap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      setStatus('Error: Selecciona una imagen del mapa.');
      return;
    }
    
    setStatus('Subiendo mapa...');
    
    const fileExt = imageFile.name.split('.').pop();
    const fileName = `map-${Date.now()}.${fileExt}`;
    
    const { error: uploadError } = await supabase.storage
      .from('projects')
      .upload(fileName, imageFile);

    if (uploadError) {
      setStatus(`Error subiendo imagen: ${uploadError.message}`);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('projects')
      .getPublicUrl(fileName);

    setStatus('Actualizando base de datos...');
    
    const { error: dbError } = await supabase
      .from('map_settings')
      .update({ image_url: publicUrl })
      .eq('id', 1);
      
    if (dbError) {
      // If update fails because row doesn't exist, try insert
      const { error: insertError } = await supabase
        .from('map_settings')
        .insert([{ id: 1, image_url: publicUrl }]);
        
      if (insertError) {
        setStatus(`Error: ${insertError.message}`);
        return;
      }
    }
    
    setStatus('¡Mapa actualizado con éxito!');
    setCurrentMapUrl(publicUrl);
    setImageFile(null);
    
    const fileInput = document.getElementById('file-upload-map') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
    
    setTimeout(() => setStatus(''), 4000);
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Settings className="text-neon-cyan" /> Ajustes Globales
      </h2>
      
      {status && (
        <div className={`p-4 rounded mb-6 ${status.includes('Error') ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50'}`}>
          {status}
        </div>
      )}

      <div className="bg-cyber-dark/50 border border-cyber-border p-6 rounded-lg">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <MapPin size={18} className="text-neon-magenta" /> Mapa de Contacto
        </h3>
        
        {currentMapUrl ? (
          <div className="mb-6 rounded overflow-hidden border border-cyber-border h-48 relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={currentMapUrl} alt="Mapa actual" className="w-full h-full object-cover" />
            <div className="absolute top-2 right-2 bg-black/80 px-2 py-1 rounded text-xs text-white">Mapa Actual</div>
          </div>
        ) : (
          <div className="mb-6 h-32 border border-cyber-border border-dashed flex items-center justify-center text-gray-500 rounded">
            No hay mapa configurado.
          </div>
        )}

        <form onSubmit={handleUpdateMap} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
              <ImageIcon size={16} /> Subir Nueva Imagen de Mapa (Reemplazará la actual)
            </label>
            <input 
              id="file-upload-map"
              type="file" 
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)}
              className="w-full bg-cyber-dark border border-cyber-border text-white px-4 py-3 rounded outline-none focus:border-neon-cyan transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-neon-cyan file:text-cyber-dark hover:file:bg-cyan-400"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="bg-neon-magenta text-white font-bold px-6 py-2 rounded hover:bg-pink-600 transition-colors"
          >
            Actualizar Mapa
          </button>
        </form>
      </div>
    </div>
  );
}
