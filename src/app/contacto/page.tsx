"use client";

import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";

const DEFAULT_MAP_URL = "/mapa-san-cristobal.jpg";

export default function Contacto() {
  const [mapUrl, setMapUrl] = useState(DEFAULT_MAP_URL);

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
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white">
          NODO DE <span className="text-[#2BFF00] text-glow-green">CONTACTO</span>
        </h1>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-[#081108] border border-[#185C1B] p-3 rounded-lg text-[#2BFF00]">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-1 text-white">Ubicación</h3>
              <p className="text-gray-400">San Cristóbal de las Casas, Chiapas<br/>Atención digital y presencial</p>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-[#081108] border border-[#185C1B] p-3 rounded-lg text-[#00D4FF]">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-1 text-white">Teléfonos</h3>
              <p className="text-gray-400">Tecnología: +52 555 123 4567<br/>Publicidad: +52 555 987 6543</p>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-[#081108] border border-[#185C1B] p-3 rounded-lg text-[#2BFF00]">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-1 text-white">Correos</h3>
              <p className="text-gray-400">hola@pixelandprint.mx<br/>soporte@pixelandprint.mx</p>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-[#081108] border border-[#185C1B] p-3 rounded-lg text-[#00D4FF]">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-1 text-white">Horario</h3>
              <p className="text-gray-400">Lunes a Viernes: 9:00 AM - 6:00 PM<br/>Sábados: 10:00 AM - 2:00 PM</p>
            </div>
          </div>
        </div>
        
        <div className="glass-panel rounded-2xl p-2 min-h-[400px] flex items-center justify-center relative overflow-hidden">
          {mapUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={mapUrl} alt="Mapa de Ubicación" className="w-full h-full object-cover rounded-xl" />
          ) : (
            <div className="absolute inset-0 bg-[#081108]/90 z-10 flex flex-col items-center justify-center p-6 text-center">
              <h3 className="text-2xl font-bold font-heading mb-2 text-[#2BFF00]">MAPA DE UBICACIÓN</h3>
              <p className="text-gray-400 text-sm">El administrador aún no ha subido el mapa.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
