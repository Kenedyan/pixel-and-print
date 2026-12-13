import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Image as ImageIcon, Upload } from 'lucide-react';

const SERVICIOS_LIST = [
  { slug: 'desarrollo-web', name: 'Desarrollo Web' },
  { slug: 'redes-sociales', name: 'Redes Sociales' },
  { slug: 'soporte-tecnico', name: 'Soporte Técnico' },
  { slug: 'impresion-dtf', name: 'Impresión DTF' },
  { slug: 'sublimacion', name: 'Sublimación' },
  { slug: 'letreros-luminosos', name: 'Letreros Luminosos' },
];

export default function ServiciosTab() {
  const [selectedService, setSelectedService] = useState(SERVICIOS_LIST[0].slug);
  const [images, setImages] = useState<string[]>([]);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [heroFile, setHeroFile] = useState<File | null>(null);

  useEffect(() => {
    fetchServiceImages();
  }, [selectedService]);

  const fetchServiceImages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('service_content')
      .select('images, hero_image')
      .eq('slug', selectedService)
      .maybeSingle();
      
    if (data) {
      setImages(data.images || []);
      setHeroImage(data.hero_image || null);
    } else {
      setImages([]);
      setHeroImage(null);
    }
    setLoading(false);
  };

  const handleAddImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      setStatus('Error: Selecciona una imagen.');
      return;
    }
    
    if (images.length >= 3) {
      setStatus('Error: Solo puedes tener un máximo de 3 imágenes por servicio.');
      return;
    }

    setStatus('Subiendo imagen...');
    
    const fileExt = imageFile.name.split('.').pop();
    const fileName = `serv-${selectedService}-${Date.now()}.${fileExt}`;
    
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

    setStatus('Actualizando galería...');
    
    const newImages = [...images, publicUrl];
    
    const { error: dbError } = await supabase
      .from('service_content')
      .upsert({ slug: selectedService, images: newImages });
      
    if (dbError) {
      setStatus(`Error: ${dbError.message}`);
      return;
    }
    
    setStatus('¡Imagen añadida con éxito!');
    setImages(newImages);
    setImageFile(null);
    
    const fileInput = document.getElementById('file-upload-service') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
    
    setTimeout(() => setStatus(''), 4000);
  };

  const handleUpdateHero = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroFile) {
      setStatus('Error: Selecciona una imagen de portada (Hero).');
      return;
    }

    setStatus('Subiendo portada Hero...');
    
    const fileExt = heroFile.name.split('.').pop();
    const fileName = `hero-${selectedService}-${Date.now()}.${fileExt}`;
    
    const { error: uploadError } = await supabase.storage
      .from('projects')
      .upload(fileName, heroFile);

    if (uploadError) {
      setStatus(`Error subiendo portada: ${uploadError.message}`);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('projects')
      .getPublicUrl(fileName);

    setStatus('Actualizando portada del servicio...');
    
    const { error: dbError } = await supabase
      .from('service_content')
      .upsert({ slug: selectedService, hero_image: publicUrl });
      
    if (dbError) {
      setStatus(`Error: ${dbError.message}`);
      return;
    }
    
    setStatus('¡Portada Hero actualizada con éxito!');
    setHeroImage(publicUrl);
    setHeroFile(null);
    
    const fileInput = document.getElementById('file-upload-hero') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
    
    setTimeout(() => setStatus(''), 4000);
  };

  const handleDeleteImage = async (imgToDelete: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta imagen de la galería?')) return;
    
    const newImages = images.filter(img => img !== imgToDelete);
    
    setStatus('Actualizando galería...');
    const { error } = await supabase
      .from('service_content')
      .update({ images: newImages })
      .eq('slug', selectedService);
      
    if (error) {
      setStatus(`Error: ${error.message}`);
    } else {
      setImages(newImages);
      setStatus('Imagen eliminada.');
      setTimeout(() => setStatus(''), 3000);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <ImageIcon className="text-neon-cyan" /> Galerías de Servicios
      </h2>
      
      <p className="text-gray-400 mb-6 text-sm">
        Sube hasta 3 imágenes reales para cada servicio. Estas aparecerán en las páginas detalladas de `/servicios/[nombre]`.
      </p>

      {status && (
        <div className={`p-4 rounded mb-6 ${status.includes('Error') ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50'}`}>
          {status}
        </div>
      )}

      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {SERVICIOS_LIST.map((srv) => (
          <button
            key={srv.slug}
            onClick={() => setSelectedService(srv.slug)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-colors border ${selectedService === srv.slug ? 'bg-neon-cyan text-cyber-dark border-neon-cyan' : 'bg-cyber-dark text-gray-400 border-cyber-border hover:border-neon-cyan/50'}`}
          >
            {srv.name}
          </button>
        ))}
      </div>

      <div className="bg-cyber-dark/50 border border-cyber-border p-6 rounded-lg mb-8">
        <h3 className="text-lg font-bold text-white mb-4">
          Imagen Principal (Hero) para: <span className="text-neon-magenta">{SERVICIOS_LIST.find(s => s.slug === selectedService)?.name}</span>
        </h3>
        
        {loading ? (
          <div className="h-32 flex items-center justify-center text-gray-500">Cargando...</div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="relative w-full h-48 sm:h-64 rounded-lg overflow-hidden border border-cyber-border bg-black/40 flex items-center justify-center">
              {heroImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={heroImage} alt="Hero" className="w-full h-full object-cover opacity-80" />
              ) : (
                <span className="text-gray-500 italic">No hay imagen Hero. Se mostrará el fondo por defecto.</span>
              )}
            </div>

            <form onSubmit={handleUpdateHero} className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1 w-full">
                <label className="block text-sm text-gray-400 mb-2">Cambiar Imagen de Portada (Hero)</label>
                <input 
                  id="file-upload-hero"
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setHeroFile(e.target.files ? e.target.files[0] : null)}
                  className="w-full bg-cyber-dark border border-cyber-border text-white px-4 py-2 rounded outline-none focus:border-neon-magenta transition-colors file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-bold file:bg-neon-magenta file:text-white hover:file:bg-pink-600"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="bg-neon-magenta text-white font-bold px-6 py-2 rounded hover:bg-pink-600 transition-colors h-11 flex items-center gap-2 w-full sm:w-auto justify-center shadow-[0_0_10px_rgba(255,0,60,0.5)]"
              >
                <Upload size={16} /> Subir Hero
              </button>
            </form>
          </div>
        )}
      </div>

      <div className="bg-cyber-dark/50 border border-cyber-border p-6 rounded-lg">
        <h3 className="text-lg font-bold text-white mb-4">
          Galería de Trabajos para: <span className="text-neon-cyan">{SERVICIOS_LIST.find(s => s.slug === selectedService)?.name}</span>
        </h3>
        
        {loading ? (
          <div className="h-32 flex items-center justify-center text-gray-500">Cargando galería...</div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-video rounded-lg overflow-hidden border border-cyber-border group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`Galería ${i}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => handleDeleteImage(img)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm font-bold hover:bg-red-600 transition-colors"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
              
              {/* Placeholders for empty slots */}
              {Array.from({ length: 3 - images.length }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-video rounded-lg border border-cyber-border border-dashed flex items-center justify-center text-gray-600 bg-black/30">
                  Espacio Disponible ({images.length + i + 1}/3)
                </div>
              ))}
            </div>

            {images.length < 3 && (
              <form onSubmit={handleAddImage} className="border-t border-cyber-border pt-6 mt-4">
                <div className="flex flex-col sm:flex-row gap-4 items-end">
                  <div className="flex-1 w-full">
                    <label className="block text-sm text-gray-400 mb-2">Añadir Nueva Imagen</label>
                    <input 
                      id="file-upload-service"
                      type="file" 
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)}
                      className="w-full bg-cyber-dark border border-cyber-border text-white px-4 py-2 rounded outline-none focus:border-neon-cyan transition-colors file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-bold file:bg-neon-cyan file:text-cyber-dark hover:file:bg-cyan-400"
                      required
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="bg-neon-cyan text-cyber-dark font-bold px-6 py-2 rounded hover:bg-cyan-400 transition-colors h-11 flex items-center gap-2 w-full sm:w-auto justify-center"
                  >
                    <Upload size={16} /> Subir Foto
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
