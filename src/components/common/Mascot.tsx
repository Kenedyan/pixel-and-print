"use client";

import { useState, useEffect } from 'react';

type Expression = 'normal' | 'happy' | 'surprised' | 'curious';

export default function Mascot() {
  const [expression, setExpression] = useState<Expression>('normal');

  useEffect(() => {
    const expressions: Expression[] = ['normal', 'happy', 'surprised', 'curious'];
    
    const interval = setInterval(() => {
      // Randomly pick a new expression, favoring 'normal'
      const random = Math.random();
      if (random < 0.6) {
        setExpression('normal');
      } else {
        const randomIndex = Math.floor(Math.random() * (expressions.length - 1)) + 1;
        setExpression(expressions[randomIndex]);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const renderFace = () => {
    switch (expression) {
      case 'happy':
        return (
          <>
            <path d="M 40 45 Q 45 40 50 45" fill="none" stroke="#00f3ff" strokeWidth="4" strokeLinecap="round" />
            <path d="M 70 45 Q 75 40 80 45" fill="none" stroke="#00f3ff" strokeWidth="4" strokeLinecap="round" />
            <path d="M 55 58 Q 60 65 65 58" fill="none" stroke="#00f3ff" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'surprised':
        return (
          <>
            <circle cx="45" cy="45" r="5" fill="#00f3ff" />
            <circle cx="75" cy="45" r="5" fill="#00f3ff" />
            <circle cx="60" cy="60" r="4" fill="#00f3ff" />
          </>
        );
      case 'curious':
        return (
          <>
            <circle cx="45" cy="45" r="4" fill="#00f3ff" />
            <line x1="70" y1="45" x2="80" y2="45" stroke="#00f3ff" strokeWidth="4" strokeLinecap="round" />
            <circle cx="60" cy="58" r="2" fill="#00f3ff" />
          </>
        );
      case 'normal':
      default:
        return (
          <>
            <circle cx="45" cy="45" r="4" fill="#00f3ff" />
            <circle cx="75" cy="45" r="4" fill="#00f3ff" />
            <path d="M 55 58 Q 60 62 65 58" fill="none" stroke="#00f3ff" strokeWidth="3" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <div className="w-20 h-28 animate-float relative cursor-pointer group" title={`Mascota: ${expression}`}>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-neon-cyan/20 rounded-full blur-2xl"></div>
      
      <svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_5px_rgba(0,243,255,0.6)] relative z-10 transition-transform group-hover:scale-105">
        <defs>
          <linearGradient id="robotBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4a4a5a" />
            <stop offset="50%" stopColor="#2a2a35" />
            <stop offset="100%" stopColor="#0a0a0f" />
          </linearGradient>
          <linearGradient id="flame" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00f3ff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#00ff66" stopOpacity="0.6" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </linearGradient>
          <filter id="glowFace">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Antenas */}
        <line x1="30" y1="20" x2="25" y2="5" stroke="#00f3ff" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="25" cy="5" r="3" fill="#00f3ff" />
        <line x1="90" y1="20" x2="95" y2="5" stroke="#00f3ff" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="95" cy="5" r="3" fill="#00f3ff" />
        
        {/* Orejeras circulares laterales */}
        <path d="M 22 35 A 8 12 0 0 0 22 65 Z" fill="#7a7a8a" />
        <path d="M 98 35 A 8 12 0 0 1 98 65 Z" fill="#7a7a8a" />
        
        {/* Cabeza bien redonda */}
        <rect x="25" y="15" width="70" height="60" rx="30" fill="url(#robotBody)" stroke="#7a7a8a" strokeWidth="2" />
        
        {/* Pantalla Frontal (Visor) */}
        <rect x="33" y="30" width="54" height="40" rx="15" fill="#050505" stroke="#00f3ff" strokeWidth="1" opacity="0.9" />
        
        {/* Rostro interactivo (más chico) */}
        <g className="transition-all duration-300" filter="url(#glowFace)">
          {renderFace()}
        </g>
        
        {/* Cuello */}
        <rect x="52" y="75" width="16" height="8" fill="#1a1a24" />
        
        {/* Cuerpo (proporcional a la imagen) */}
        <path d="M 35 85 Q 60 75 85 85 L 90 110 Q 60 135 30 110 Z" fill="url(#robotBody)" stroke="#7a7a8a" strokeWidth="2" />
        
        {/* Placas del cuerpo */}
        <path d="M 40 90 Q 60 85 80 90 L 82 105 Q 60 120 38 105 Z" fill="none" stroke="#7a7a8a" strokeWidth="1" opacity="0.5" />
        
        {/* Símbolo "P" en el pecho (Escudo) */}
        <polygon points="60,92 68,98 60,110 52,98" fill="#1a1a24" stroke="#d4af37" strokeWidth="1.5" />
        <text x="60" y="104" fill="#00f3ff" fontSize="9" fontFamily="Arial" fontWeight="bold" textAnchor="middle">P</text>
        
        {/* Brazos articulados */}
        <path d="M 32 90 Q 20 100 25 115" fill="none" stroke="url(#robotBody)" strokeWidth="6" strokeLinecap="round" />
        <path d="M 88 90 Q 100 100 95 115" fill="none" stroke="url(#robotBody)" strokeWidth="6" strokeLinecap="round" />
        
        {/* Fuego del propulsor (animado) */}
        <g className="animate-thruster">
          <path d="M 50 125 Q 60 160 70 125" fill="url(#flame)" />
          <path d="M 55 125 Q 60 145 65 125" fill="#fff" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
}
