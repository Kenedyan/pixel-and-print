"use client";

import { MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function FloatingWhatsappBtn() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after scrolling down a bit or immediately
    const toggleVisibility = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    
    // Default to visible anyway for immediate access as requested
    setIsVisible(true);
    
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleWhatsApp = () => {
    const msg = "Hola, vengo de la página web y quiero más información sobre sus servicios.";
    const url = `https://wa.me/521234567890?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  if (!isVisible) return null;

  return (
    <button 
      onClick={handleWhatsApp}
      className="fixed bottom-6 right-6 z-[100] bg-cyber-dark text-neon-green p-4 rounded-full border border-neon-green shadow-[0_0_15px_rgba(0,255,102,0.5)] transition-all hover:scale-110 hover:bg-neon-green hover:text-cyber-dark hover:shadow-[0_0_25px_rgba(0,255,102,0.8)] group flex items-center justify-center"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-cyber-dark border border-cyber-border text-white text-sm px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Pedidos Rápidos
      </span>
      
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-full border border-neon-green animate-ping opacity-75"></span>
    </button>
  );
}
