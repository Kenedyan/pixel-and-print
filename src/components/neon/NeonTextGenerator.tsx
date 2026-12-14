"use client";

import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';

const fonts = [
  { name: 'Orbitron', class: 'font-heading' },
  { name: 'Rajdhani', class: 'font-sans' },
  { name: 'Inter', class: 'font-sans' },
];

const colors = [
  { name: 'Verde Neón', hex: '#2bff00', textShadow: '0 0 10px #fff, 0 0 20px #2bff00, 0 0 40px #2bff00, 0 0 80px #2bff00, 0 0 120px rgba(43, 255, 0, 0.8)' },
  { name: 'Azul Neón', hex: '#00d4ff', textShadow: '0 0 10px #fff, 0 0 20px #00d4ff, 0 0 40px #00d4ff, 0 0 80px #00d4ff, 0 0 120px rgba(0, 212, 255, 0.8)' },
  { name: 'Magenta', hex: '#ff003c', textShadow: '0 0 10px #fff, 0 0 20px #ff003c, 0 0 40px #ff003c, 0 0 80px #ff003c, 0 0 120px rgba(255, 0, 60, 0.8)' },
  { name: 'Amarillo', hex: '#fffb00', textShadow: '0 0 10px #fff, 0 0 20px #fffb00, 0 0 40px #fffb00, 0 0 80px #fffb00, 0 0 120px rgba(255, 251, 0, 0.8)' },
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
    <div className="glass-panel p-6 md:p-8 rounded-2xl max-w-5xl mx-auto my-10">
      <div className="text-center mb-8">
        <span className="text-xs font-heading tracking-widest uppercase text-[#2BFF00]">
          Simulador de Neón Flex
        </span>
        <h2 className="text-3xl font-heading font-bold text-white mt-2">
          Generador de <span className="text-[#2BFF00]">Letreros Neón</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <label className="block text-xs text-gray-400 mb-2 uppercase tracking-widest font-sans font-semibold">
              Texto del letrero
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full bg-[#081108] border border-[#185C1B] text-white px-4 py-3 rounded-md outline-none focus:border-[#2BFF00] transition-colors"
              placeholder="Escribe tu texto..."
              maxLength={25}
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-2 uppercase tracking-widest font-sans font-semibold">
              Tipografía
            </label>
            <div className="flex flex-wrap gap-3">
              {fonts.map((f) => (
                <button
                  key={f.name}
                  type="button"
                  onClick={() => setSelectedFont(f)}
                  className={`px-4 py-2 rounded-md border text-sm transition-all ${
                    selectedFont.name === f.name
                      ? 'border-[#2BFF00] text-[#2BFF00] bg-[#2BFF00]/10'
                      : 'border-[#185C1B] bg-[#081108] text-gray-400 hover:border-[#2BFF00]/60'
                  }`}
                >
                  <span className={f.class}>{f.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-2 uppercase tracking-widest font-sans font-semibold">
              Color Neón
            </label>
            <div className="flex gap-4">
              {colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${
                    selectedColor.name === c.name ? 'scale-110 border-white' : 'border-transparent'
                  }`}
                  style={{
                    backgroundColor: c.hex,
                    boxShadow: selectedColor.name === c.name ? `0 0 16px ${c.hex}` : 'none',
                  }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleOrder}
            className="w-full mt-4 bg-[#081108] border border-[#2BFF00] text-[#2BFF00] hover:bg-[#2BFF00] hover:text-[#030503] font-bold py-4 rounded-md transition-all flex items-center justify-center gap-2 shadow-[0_0_16px_rgba(43,255,0,0.15)]"
          >
            <ShoppingCart size={20} /> Solicitar Cotización por WhatsApp
          </button>
        </div>

        <div className="bg-[#030503] rounded-xl flex items-center justify-center min-h-[300px] border border-[#185C1B] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?q=80&w=600&auto=format&fit=crop')] opacity-25 bg-cover bg-center grayscale mix-blend-overlay"></div>

          <div
            className="absolute inset-0 transition-opacity duration-300 opacity-25 pointer-events-none"
            style={{ background: `radial-gradient(circle at center, ${selectedColor.hex}, transparent 70%)` }}
          ></div>

          <div
            className={`text-5xl md:text-6xl text-center p-8 z-10 transition-all duration-300 ${selectedFont.class}`}
            style={{
              color: '#fff',
              textShadow: selectedColor.textShadow,
              wordBreak: 'break-word',
            }}
          >
            {text || 'Escribe algo'}
          </div>
        </div>
      </div>
    </div>
  );
}
