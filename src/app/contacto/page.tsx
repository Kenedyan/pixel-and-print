"use client";

import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Contacto() {
  const [mapUrl, setMapUrl] = useState('');

  useEffect(() => {
    const fetchMap = async () => {
      const { data } = await supabase.from('map_settings').select('image_url').eq('id', 1).single();
      if (data?.image_url) {
        setMapUrl(data.image_url);
      }
    };
    fetchMap();
  }, []);

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-heading font-bold mb-16 text-center text-glow-cyan text-neon-cyan">CONTACTO</h1>
      
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="flex flex-col gap-8">
          <div className="glass-panel p-6 rounded-lg flex items-start gap-4">
            <div className="bg-neon-cyan/10 p-3 rounded-sm text-neon-cyan">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-1">Ubicación</h3>
              <p className="text-gray-400">Ciudad Tecnológica, Sector 7G<br/>Edificio Cyber, Oficina 404</p>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-lg flex items-start gap-4">
            <div className="bg-neon-magenta/10 p-3 rounded-sm text-neon-magenta">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-1">Teléfonos</h3>
              <p className="text-gray-400">Tecnología: +52 555 123 4567<br/>Publicidad: +52 555 987 6543</p>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-lg flex items-start gap-4">
            <div className="bg-neon-green/10 p-3 rounded-sm text-neon-green">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-1">Correos</h3>
              <p className="text-gray-400">tech@cyberagency.com<br/>ads@cyberagency.com</p>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-lg flex items-start gap-4">
            <div className="bg-white/10 p-3 rounded-sm text-white">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-1">Horario</h3>
              <p className="text-gray-400">Lunes a Viernes: 9:00 AM - 6:00 PM<br/>Sábados: 10:00 AM - 2:00 PM</p>
            </div>
          </div>
        </div>
        
        <div className="glass-panel rounded-lg p-2 min-h-[400px] flex items-center justify-center relative overflow-hidden">
          {mapUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={mapUrl} alt="Mapa de Ubicación" className="w-full h-full object-cover rounded" />
          ) : (
            <div className="absolute inset-0 bg-cyber-dark/80 z-10 flex flex-col items-center justify-center p-6 text-center">
              <h3 className="text-2xl font-bold font-heading mb-2 text-neon-cyan">MAPA DE UBICACIÓN</h3>
              <p className="text-gray-400 text-sm">El administrador aún no ha subido el mapa.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
