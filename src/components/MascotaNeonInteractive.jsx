'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';

const COLOR_KEYS = ['verde', 'rojo', 'morado', 'naranja', 'amarillo', 'rainbow'];
const EXPRESIONES = ['feliz', 'asombrado', 'gracioso', 'feliz'];

const GLOW_STYLES = {
  verde: { shadow: 'drop-shadow-[0_0_50px_rgba(16,185,129,0.9)]', bg: 'bg-emerald-400/20' },
  rojo: { shadow: 'drop-shadow-[0_0_50px_rgba(239,68,68,0.9)]', bg: 'bg-red-500/20' },
  morado: { shadow: 'drop-shadow-[0_0_50px_rgba(168,85,247,0.9)]', bg: 'bg-purple-500/20' },
  naranja: { shadow: 'drop-shadow-[0_0_50px_rgba(249,115,22,0.9)]', bg: 'bg-orange-500/20' },
  amarillo: { shadow: 'drop-shadow-[0_0_50px_rgba(234,179,8,0.9)]', bg: 'bg-yellow-400/20' },
  rainbow: { shadow: 'drop-shadow-[0_0_60px_rgba(0,255,200,0.9)]', bg: 'bg-gradient-to-r from-red-500 via-green-500 to-blue-500 opacity-25 animate-pulse' },
};

export default function MascotaNeonInteractive() {
  const [colorGlow, setColorGlow] = useState('verde');
  const [expresion, setExpresion] = useState('feliz');
  const [chispas, setChispas] = useState([]);
  
  const controls = useAnimation();

  useEffect(() => {
    // Cambio automático de colores
    const timerColor = setInterval(() => {
      const nextColor = COLOR_KEYS[Math.floor(Math.random() * COLOR_KEYS.length)];
      setColorGlow(nextColor);
    }, 6000);

    // Chispas en la estrella
    const timerChispas = setInterval(() => {
      const nuevasChispas = Array.from({ length: 3 }).map((_, i) => ({
        id: Date.now() + i,
        x: (Math.random() - 0.5) * 45,
        y: -Math.random() * 35 - 15,
        size: Math.random() * 5 + 3,
      }));
      setChispas(nuevasChispas);
    }, 1500);

    return () => {
      clearInterval(timerColor);
      clearInterval(timerChispas);
    };
  }, []);

  // Máquina de estados física en bucle
  useEffect(() => {
    let isMounted = true;
    
    const runSequence = async () => {
      while (isMounted) {
        // Estado 1: Reposo Flotante
        setExpresion('feliz');
        await controls.start({
          x: 0,
          y: [-15, 15, -15],
          rotate: 0,
          scale: 1,
          transition: { duration: 5, repeat: 1, ease: 'easeInOut' }
        });
        
        if (!isMounted) break;

        // Estado 2: Corrida
        setExpresion('feliz');
        await controls.start({
          x: [-200, 50],
          y: [-10, 10, -10, 10],
          rotate: 12,
          transition: { duration: 1.5, ease: 'linear' }
        });

        if (!isMounted) break;

        // Estado 3: Tropiezo
        setExpresion('asombrado');
        await controls.start({
          x: 100,
          y: -20,
          rotate: 45,
          transition: { duration: 0.3, ease: 'easeOut' }
        });

        if (!isMounted) break;

        // Estado 4: Caída Sentado
        setExpresion('asombrado');
        await controls.start({
          x: 120,
          y: 40,
          rotate: -10,
          scaleY: 0.85,
          transition: { type: 'spring', bounce: 0.6, duration: 0.6 }
        });

        // Espera un momento en el suelo
        await new Promise(r => setTimeout(r, 1000));
        
        if (!isMounted) break;

        // Estado 5: Sacudida / Levantada
        setExpresion('gracioso');
        await controls.start({
          y: 0,
          scaleY: 1,
          scale: 1,
          rotate: 0,
          transition: { type: 'spring', bounce: 0.5, duration: 0.8 }
        });

        if (!isMounted) break;

        // Estado 6: Saludo
        await controls.start({
          rotate: [0, -15, 15, 0],
          transition: { duration: 1.2, ease: 'easeInOut' }
        });

        if (!isMounted) break;

        // Retorno al centro
        setExpresion('feliz');
        await controls.start({
          x: 0,
          transition: { duration: 1.5, ease: 'easeInOut' }
        });
      }
    };

    runSequence();

    return () => {
      isMounted = false;
      controls.stop();
    };
  }, [controls]);

  const estiloActual = GLOW_STYLES[colorGlow] || GLOW_STYLES.verde;

  const renderCara = () => {
    switch (expresion) {
      case 'asombrado':
        return (
          <svg className="w-20 h-14 text-cyan-300 drop-shadow-[0_0_12px_#67e8f9]" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round">
            <circle cx="25" cy="25" r="9" fill="currentColor" />
            <circle cx="75" cy="25" r="9" fill="currentColor" />
            <circle cx="50" cy="45" r="7" fill="none" strokeWidth="6" />
          </svg>
        );
      case 'gracioso':
        return (
          <svg className="w-20 h-14 text-cyan-300 drop-shadow-[0_0_12px_#67e8f9]" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
            <path d="M15 20 L30 30 L15 40" />
            <circle cx="75" cy="28" r="8" fill="currentColor" />
            <path d="M35 42 Q50 58 65 42" />
          </svg>
        );
      case 'feliz':
      default:
        return (
          <svg className="w-20 h-14 text-cyan-300 drop-shadow-[0_0_12px_#67e8f9]" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
            <path d="M15 30 Q25 15 35 30" />
            <path d="M65 30 Q75 15 85 30" />
            <path d="M38 42 Q50 52 62 42" />
          </svg>
        );
    }
  };

  return (
    <div className="relative flex items-center justify-center p-12 min-h-[500px]">
      <div className={`absolute w-96 h-96 rounded-full blur-3xl transition-all duration-1000 ease-in-out ${estiloActual.bg}`} />

      <motion.div
        className="relative select-none"
        animate={controls}
        whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
      >
        {colorGlow === 'rainbow' && (
          <div className="absolute inset-0 rounded-full blur-3xl bg-[conic-gradient(at_center,_var(--tw-gradient-stops))] from-red-500 via-purple-500 via-blue-500 via-green-500 to-red-500 animate-spin opacity-70" />
        )}
        <img
          src="/mascota.png"
          alt="Mascota Pixels & Print"
          className={`relative z-10 w-80 md:w-[450px] h-auto transition-all duration-1000 ease-in-out ${estiloActual.shadow}`}
        />

        <div className="absolute top-[28%] left-[50%] -translate-x-1/2 z-20 pointer-events-none">
          {renderCara()}
        </div>

        <div className="absolute top-[8%] left-[48%] -translate-x-1/2 z-20 pointer-events-none">
          <AnimatePresence>
            {chispas.map((spark) => (
              <motion.span
                key={spark.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                animate={{ opacity: 0, x: spark.x, y: spark.y, scale: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{ width: spark.size, height: spark.size }}
                className="absolute rounded-full bg-white shadow-[0_0_12px_#ffffff]"
              />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
