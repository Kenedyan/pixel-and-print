'use client';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function VideoMascot() {
  const [currentVideo, setCurrentVideo] = useState('/videos/mascota_iniciando.webm');
  const [nextVideoQueue, setNextVideoQueue] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pathname = usePathname();
  const [hasInitiated, setHasInitiated] = useState(false);

  // Reproducir video al cambiar
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(e => console.log('Autoplay prevent:', e));
    }
  }, [currentVideo]);

  // Manejador de fin de video: Controla el flujo natural sin usar el atributo loop
  const handleVideoEnded = () => {
    if (nextVideoQueue) {
      // Si hay un video en cola (porque cambió de sección), lo iniciamos ahora que terminó el anterior
      setCurrentVideo(nextVideoQueue);
      setNextVideoQueue(null);
      if (!hasInitiated) setHasInitiated(true);
    } else {
      // Si no hay nada en cola, repetimos el saludo (bucle manual) o regresamos al saludo
      if (currentVideo === '/videos/mascota-saludo.webm' || currentVideo === '/videos/mascota_panel.webm') {
        videoRef.current?.play(); // Mantiene el bucle sin cortes
      } else {
        // Terminó una acción de una sola vez (enojada, tropieza, gatea), regresa al saludo
        setCurrentVideo('/videos/mascota-saludo.webm');
        if (!hasInitiated) setHasInitiated(true);
      }
    }
  };

  // Reaccionar a cambios de ruta con animaciones específicas usando la cola (Queue)
  useEffect(() => {
    if (hasInitiated) {
      let targetVideo = '/videos/mascota-saludo.webm';
      
      switch (pathname) {
        case '/contacto':
          targetVideo = '/videos/mascota_lee.webm';
          break;
        case '/cotizaciones':
          targetVideo = '/videos/mascota_panel.webm';
          break;
        case '/trabajos':
          targetVideo = '/videos/mascota_gatea.webm';
          break;
        case '/servicios':
          targetVideo = '/videos/mascota_tropiesa.webm';
          break;
        case '/nosotros':
          targetVideo = '/videos/mascota-saludo.webm';
          break;
        case '/':
          targetVideo = '/videos/mascota_iniciando.webm';
          break;
      }
      
      // En lugar de cortar el video actual de golpe, lo ponemos en cola
      if (currentVideo !== targetVideo) {
        setNextVideoQueue(targetVideo);
      }
    }
  }, [pathname, hasInitiated]);

  const handleMouseEnter = () => {
    if (hasInitiated && currentVideo === '/videos/mascota-saludo.webm') {
      // Para no cortar el saludo a la mitad, encolamos el panel interactivo
      setNextVideoQueue('/videos/mascota_panel.webm');
    }
  };

  const handleMouseLeave = () => {
    if (currentVideo === '/videos/mascota_panel.webm' || nextVideoQueue === '/videos/mascota_panel.webm') {
      // Volvemos al saludo natural al terminar
      setNextVideoQueue('/videos/mascota-saludo.webm');
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (hasInitiated) {
      // El clic es un impacto físico directo, este SÍ debe reaccionar de inmediato
      setCurrentVideo('/videos/mascota_enojada.webm');
      setNextVideoQueue(null);
    }
  };

  return (
    <div 
      className="w-[100px] h-[100px] relative cursor-pointer pointer-events-auto shrink-0 flex items-center justify-center -ml-2 mr-2"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <video
        ref={videoRef}
        src={currentVideo}
        muted
        playsInline
        onEnded={handleVideoEnded}
        className="w-[200px] max-w-none h-auto object-contain transform scale-[0.85] origin-center mix-blend-screen drop-shadow-[0_0_12px_rgba(0,243,255,0.8)] transition-all duration-300"
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
}
