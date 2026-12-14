'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';

const MASCOT_VIDEOS = [
  '/videos/mascota_iniciando.webm',
  '/videos/mascota-saludo.webm',
  '/videos/mascota_panel.webm',
  '/videos/mascota_lee.webm',
  '/videos/mascota_gatea.webm',
  '/videos/mascota_tropiesa.webm',
  '/videos/mascota_enojada.webm',
] as const;

type MascotVideo = (typeof MASCOT_VIDEOS)[number];

const LOOP_VIDEOS = new Set<MascotVideo>([
  '/videos/mascota-saludo.webm',
  '/videos/mascota_panel.webm',
]);

function getRouteVideo(pathname: string): MascotVideo {
  switch (pathname) {
    case '/contacto':
      return '/videos/mascota_lee.webm';
    case '/cotizaciones':
      return '/videos/mascota_panel.webm';
    case '/trabajos':
      return '/videos/mascota_gatea.webm';
    case '/servicios':
      return '/videos/mascota_tropiesa.webm';
    case '/nosotros':
    case '/':
    default:
      return '/videos/mascota-saludo.webm';
  }
}

export default function VideoMascot() {
  const pathname = usePathname();
  const [activeVideo, setActiveVideo] = useState<MascotVideo>('/videos/mascota_iniciando.webm');
  const [outgoingVideo, setOutgoingVideo] = useState<MascotVideo | null>(null);

  const videoRefs = useRef<Partial<Record<MascotVideo, HTMLVideoElement | null>>>({});
  const activeVideoRef = useRef<MascotVideo>('/videos/mascota_iniciando.webm');
  const queuedVideoRef = useRef<MascotVideo | null>(null);
  const hasInitiatedRef = useRef(false);
  const fadeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTapTimeRef = useRef(0);
  const lastAngryTriggerRef = useRef(0);

  const commitSwap = useCallback((nextVideo: MascotVideo) => {
    const previous = activeVideoRef.current;
    if (previous === nextVideo) return;

    if (fadeTimeoutRef.current) {
      clearTimeout(fadeTimeoutRef.current);
    }

    activeVideoRef.current = nextVideo;
    setOutgoingVideo(previous);
    setActiveVideo(nextVideo);

    fadeTimeoutRef.current = setTimeout(() => {
      const prevEl = videoRefs.current[previous];
      if (prevEl && activeVideoRef.current !== previous) {
        prevEl.pause();
        prevEl.currentTime = 0;
      }
      setOutgoingVideo((curr) => (curr === previous ? null : curr));
    }, 220);
  }, []);

  const transitionTo = useCallback(
    (target: MascotVideo, restartIfSame = false) => {
      const targetEl = videoRefs.current[target];
      if (!targetEl) return;

      if (activeVideoRef.current === target) {
        if (restartIfSame) {
          targetEl.currentTime = 0;
          targetEl.play().catch(() => {});
        }
        return;
      }

      targetEl.currentTime = 0;

      const finishWhenReady = () => {
        const swap = () => requestAnimationFrame(() => commitSwap(target));
        if (targetEl.readyState >= 2) {
          swap();
          return;
        }
        const onCanPlay = () => {
          targetEl.removeEventListener('canplay', onCanPlay);
          swap();
        };
        targetEl.addEventListener('canplay', onCanPlay, { once: true });
      };

      const playPromise = targetEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(finishWhenReady)
          .catch(() => {
            // Si el navegador bloquea autoplay con audio/política, igual permitimos el cambio visual
            commitSwap(target);
          });
      } else {
        finishWhenReady();
      }
    },
    [commitSwap]
  );

  // Iniciar suavemente la animación de arranque al montar
  useEffect(() => {
    const startEl = videoRefs.current['/videos/mascota_iniciando.webm'];
    if (startEl) {
      startEl.play().catch(() => {});
    }

    return () => {
      if (fadeTimeoutRef.current) {
        clearTimeout(fadeTimeoutRef.current);
      }
    };
  }, []);

  // Encolar animación al navegar entre rutas sin cortar la animación en curso
  useEffect(() => {
    if (!hasInitiatedRef.current) return;
    const targetVideo = getRouteVideo(pathname);
    if (activeVideoRef.current !== targetVideo) {
      queuedVideoRef.current = targetVideo;
    }
  }, [pathname]);

  const handleVideoEnded = (src: MascotVideo) => {
    if (src !== activeVideoRef.current) return;

    if (!hasInitiatedRef.current) {
      hasInitiatedRef.current = true;
    }

    if (queuedVideoRef.current) {
      const next = queuedVideoRef.current;
      queuedVideoRef.current = null;
      transitionTo(next);
      return;
    }

    if (LOOP_VIDEOS.has(src)) {
      const el = videoRefs.current[src];
      if (el) {
        el.currentTime = 0;
        el.play().catch(() => {});
      }
      return;
    }

    transitionTo('/videos/mascota-saludo.webm');
  };

  const handleMouseEnter = () => {
    if (hasInitiatedRef.current && activeVideoRef.current === '/videos/mascota-saludo.webm') {
      queuedVideoRef.current = '/videos/mascota_panel.webm';
    }
  };

  const handleMouseLeave = () => {
    if (
      activeVideoRef.current === '/videos/mascota_panel.webm' ||
      queuedVideoRef.current === '/videos/mascota_panel.webm'
    ) {
      queuedVideoRef.current = '/videos/mascota-saludo.webm';
    }
  };

  const triggerAngry = () => {
    const now = Date.now();
    if (now - lastAngryTriggerRef.current < 400) return;
    lastAngryTriggerRef.current = now;
    hasInitiatedRef.current = true;
    queuedVideoRef.current = null;
    transitionTo('/videos/mascota_enojada.webm', true);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const now = Date.now();
    if (now - lastTapTimeRef.current <= 380) {
      lastTapTimeRef.current = 0;
      triggerAngry();
    } else {
      lastTapTimeRef.current = now;
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    triggerAngry();
  };

  const isAngry = activeVideo === '/videos/mascota_enojada.webm';

  return (
    <div
      className="w-[100px] h-[100px] relative cursor-pointer pointer-events-auto shrink-0 flex items-center justify-center -ml-2 mr-2 select-none touch-manipulation"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onPointerUp={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      title="Doble clic para interactuar con la mascota"
    >
      {MASCOT_VIDEOS.map((src) => {
        const isActive = activeVideo === src;
        const isOutgoing = outgoingVideo === src;
        const opacityClass = isActive
          ? 'opacity-100 z-20'
          : isOutgoing
          ? 'opacity-0 z-10'
          : 'opacity-0 z-0';

        return (
          <video
            key={src}
            ref={(el) => {
              videoRefs.current[src] = el;
            }}
            src={src}
            preload="auto"
            muted
            playsInline
            onEnded={() => handleVideoEnded(src)}
            className={`absolute w-[200px] max-w-none h-auto object-contain transform scale-[0.85] origin-center mix-blend-screen transition-opacity duration-200 pointer-events-none ${opacityClass} ${
              isAngry && isActive
                ? 'drop-shadow-[0_0_16px_rgba(255,0,60,0.9)]'
                : 'drop-shadow-[0_0_12px_rgba(43,255,0,0.65)]'
            }`}
          />
        );
      })}
    </div>
  );
}
