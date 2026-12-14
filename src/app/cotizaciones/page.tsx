"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Cotizaciones() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Desarrollo Web",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const { error } = await supabase.from("quotes").insert([
      {
        name: formData.name,
        email: formData.email,
        service: formData.service,
        message: formData.message
      }
    ]);

    if (error) {
      console.error(error);
      setStatus("error");
    } else {
      setStatus("success");
      setFormData({ name: "", email: "", service: "Desarrollo Web", message: "" });
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">
          COTIZACIONES E <span className="text-[#2BFF00] text-glow-green">IDEAS</span>
        </h1>
        <p className="text-gray-400">
          ¿Tienes un proyecto en mente? Cuéntanos tu idea y te prepararemos un presupuesto a medida.
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-2xl flex flex-col gap-6">
        {status === "success" && (
          <div className="bg-[#2BFF00]/15 border border-[#2BFF00] text-[#2BFF00] p-4 rounded-md text-center font-bold">
            ¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.
          </div>
        )}
        
        {status === "error" && (
          <div className="bg-red-500/20 border border-red-500 text-red-400 p-4 rounded-md text-center font-bold">
            Hubo un error al enviar el mensaje. Por favor intenta de nuevo.
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre" className="text-xs text-gray-400 uppercase tracking-wider font-bold">Nombre</label>
            <input 
              type="text" 
              id="nombre" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="bg-[#081108] border border-[#185C1B] rounded-md px-4 py-3 focus:outline-none focus:border-[#2BFF00] transition-all text-white" 
              placeholder="Tu nombre o empresa" 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-xs text-gray-400 uppercase tracking-wider font-bold">Correo Electrónico</label>
            <input 
              type="email" 
              id="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="bg-[#081108] border border-[#185C1B] rounded-md px-4 py-3 focus:outline-none focus:border-[#2BFF00] transition-all text-white" 
              placeholder="tucorreo@ejemplo.com" 
            />
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="servicio" className="text-xs text-gray-400 uppercase tracking-wider font-bold">Servicio de Interés</label>
          <select 
            id="servicio" 
            value={formData.service}
            onChange={(e) => setFormData({...formData, service: e.target.value})}
            className="bg-[#081108] border border-[#185C1B] rounded-md px-4 py-3 focus:outline-none focus:border-[#2BFF00] text-gray-200"
          >
            <option value="Desarrollo Web">Desarrollo Web</option>
            <option value="Redes Sociales">Redes Sociales</option>
            <option value="Soporte Técnico">Soporte Técnico</option>
            <option value="Impresión DTF / Sublimación">Impresión DTF / Sublimación</option>
            <option value="Letreros Luminosos">Letreros Luminosos</option>
            <option value="Otro / Idea Personalizada">Otro / Idea Personalizada</option>
          </select>
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="idea" className="text-xs text-gray-400 uppercase tracking-wider font-bold">Describe tu Idea</label>
          <textarea 
            id="idea" 
            rows={5} 
            required
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            className="bg-[#081108] border border-[#185C1B] rounded-md px-4 py-3 focus:outline-none focus:border-[#2BFF00] transition-all resize-none text-white" 
            placeholder="Detalla lo que tienes en mente..."
          ></textarea>
        </div>
        
        <button 
          type="submit" 
          disabled={status === "loading"}
          className="mt-2 bg-[#2BFF00] text-[#030503] font-bold font-heading text-base py-4 rounded-md shadow-[0_0_20px_rgba(43,255,0,0.35)] hover:bg-[#39FF14] transition-all disabled:opacity-50"
        >
          {status === "loading" ? "ENVIANDO..." : "ENVIAR SOLICITUD"}
        </button>
      </form>
    </div>
  );
}
