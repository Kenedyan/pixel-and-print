"use client";

import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';

const fonts = [
  { name: 'Orbitron', class: 'font-heading' },
  { name: 'Rajdhani', class: 'font-sans' },
  { name: 'Inter', class: 'font-sans' }, // Fallback standard
];

const colors = [
  { name: 'Cian', hex: '#00f3ff', glowClass: 'shadow-cyan-500/50', textShadow: '0 0 10px #fff, 0 0 20px #00f3ff, 0 0 40px #00f3ff, 0 0 80px #00f3ff, 0 0 120px rgba(0, 243, 255, 0.8)' },
  { name: 'Magenta', hex: '#ff003c', glowClass: 'shadow-pink-500/50', textShadow: '0 0 10px #fff, 0 0 20px #ff003c, 0 0 40px #ff003c, 0 0 80px #ff003c, 0 0 120px rgba(255, 0, 60, 0.8)' },
  { name: 'Verde Neón', hex: '#00ff66', glowClass: 'shadow-green-500/50', textShadow: '0 0 10px #fff, 0 0 20px #00ff66, 0 0 40px #00ff66, 0 0 80px #00ff66, 0 0 120px rgba(0, 255, 102, 0.8)' },
  { name: 'Amarillo', hex: '#fffb00', glowClass: 'shadow-yellow-500/50', textShadow: '0 0 10px #fff, 0 0 20px #fffb00, 0 0 40px #fffb00, 0 0 80px #fffb00, 0 0 120px rgba(255, 251, 0, 0.8)' },
];

export default function NeonTextGenerator() {
  const [text, setText] = useState('PIXELS');
  const [selectedFont, setSelectedFont] = useState(fonts[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const handleOrder = () => {
    const msg = `Hola Pixels & Print, me gustaría cotizar un letrero neón con el texto: "${text}", color: ${selectedColor.name}, y tipografía: ${selectedFont.name}.`;
    const url = `https://wa.me/521234567890?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="glass-panel p-8 rounded-xl max-w-4xl mx-auto my-12">
      <h2 className="text-3xl font-heading text-white mb-6 text-center">Generador de Letreros Neón</h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Controls */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2 uppercase tracking-widest font-sans font-semibold">Texto del letrero</label>
            <input 
              type="text" 
              value={text} 
              onChange={(e) => setText(e.target.value)}
              className="w-full bg-cyber-dark border border-cyber-border text-white px-4 py-3 rounded outline-none focus:border-neon-cyan transition-colors"
              placeholder="Escribe tu texto..."
              maxLength={25}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2 uppercase tracking-widest font-sans font-semibold">Tipografía</label>
            <div className="flex flex-wrap gap-3">
              {fonts.map((f) => (
                <button
                  key={f.name}
                  onClick={() => setSelectedFont(f)}
                  className={`px-4 py-2 rounded border ${selectedFont.name === f.name ? 'border-white text-white bg-white/10' : 'border-cyber-border text-gray-400 hover:border-gray-500'} transition-all`}
                >
                  <span className={f.class}>{f.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2 uppercase tracking-widest font-sans font-semibold">Color Neón</label>
            <div className="flex gap-4">
              {colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${selectedColor.name === c.name ? 'scale-110 border-white' : 'border-transparent'}`}
                  style={{ backgroundColor: c.hex, boxShadow: selectedColor.name === c.name ? `0 0 15px ${c.hex}` : 'none' }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <button 
            onClick={handleOrder}
            className="w-full mt-6 bg-transparent border border-white text-white font-bold py-4 rounded hover:bg-white hover:text-cyber-dark transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart size={20} /> Solicitar Cotización por WhatsApp
          </button>
        </div>

        {/* Live Preview */}
        <div className="bg-[#050505] rounded-xl flex items-center justify-center min-h-[300px] border border-cyber-border relative overflow-hidden">
          {/* Brick wall or dark texture overlay could go here */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?q=80&w=600&auto=format&fit=crop')] opacity-30 bg-cover bg-center grayscale mix-blend-overlay"></div>
          
          {/* Ambient Glow behind text */}
          <div className="absolute inset-0 transition-opacity duration-300 opacity-20 pointer-events-none" style={{ background: `radial-gradient(circle at center, ${selectedColor.hex}, transparent 70%)` }}></div>
          
          <div 
            className={`text-5xl md:text-6xl text-center p-8 z-10 transition-all duration-300 ${selectedFont.class}`}
            style={{ 
              color: '#fff', 
              textShadow: selectedColor.textShadow,
              wordBreak: 'break-word'
            }}
          >
            {text || 'Escribe algo'}
          </div>
        </div>
      </div>
    </div>
  );
}
