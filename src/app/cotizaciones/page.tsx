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
    <div className="container mx-auto px-4 py-20 max-w-3xl">
      <h1 className="text-4xl font-heading font-bold mb-4 text-center text-glow-green text-neon-green">COTIZACIONES E IDEAS</h1>
      <p className="text-center text-gray-400 mb-12">
        ¿Tienes un proyecto en mente? Cuéntanos tu idea y te prepararemos un presupuesto a medida.
      </p>
      
      <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-lg flex flex-col gap-6">
        {status === "success" && (
          <div className="bg-neon-green/20 border border-neon-green text-neon-green p-4 rounded-sm text-center font-bold">
            ¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.
          </div>
        )}
        
        {status === "error" && (
          <div className="bg-red-500/20 border border-red-500 text-red-500 p-4 rounded-sm text-center font-bold">
            Hubo un error al enviar el mensaje. Por favor intenta de nuevo.
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre" className="text-sm text-gray-400 uppercase tracking-wider font-bold">Nombre</label>
            <input 
              type="text" 
              id="nombre" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="bg-cyber-dark/50 border border-cyber-border rounded-sm px-4 py-3 focus:outline-none focus:border-neon-green focus:shadow-[0_0_10px_rgba(0,255,102,0.2)] transition-all text-white" 
              placeholder="Tu nombre o empresa" 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm text-gray-400 uppercase tracking-wider font-bold">Correo Electrónico</label>
            <input 
              type="email" 
              id="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="bg-cyber-dark/50 border border-cyber-border rounded-sm px-4 py-3 focus:outline-none focus:border-neon-green focus:shadow-[0_0_10px_rgba(0,255,102,0.2)] transition-all text-white" 
              placeholder="tucorreo@ejemplo.com" 
            />
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="servicio" className="text-sm text-gray-400 uppercase tracking-wider font-bold">Servicio de Interés</label>
          <select 
            id="servicio" 
            value={formData.service}
            onChange={(e) => setFormData({...formData, service: e.target.value})}
            className="bg-cyber-dark/50 border border-cyber-border rounded-sm px-4 py-3 focus:outline-none focus:border-neon-green text-gray-300"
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
          <label htmlFor="idea" className="text-sm text-gray-400 uppercase tracking-wider font-bold">Describe tu Idea</label>
          <textarea 
            id="idea" 
            rows={5} 
            required
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            className="bg-cyber-dark/50 border border-cyber-border rounded-sm px-4 py-3 focus:outline-none focus:border-neon-green focus:shadow-[0_0_10px_rgba(0,255,102,0.2)] transition-all resize-none text-white" 
            placeholder="Detalla lo que tienes en mente..."
          ></textarea>
        </div>
        
        <button 
          type="submit" 
          disabled={status === "loading"}
          className="mt-4 bg-neon-green text-cyber-dark font-bold font-heading text-lg py-4 rounded-sm hover:shadow-[0_0_20px_rgba(0,255,102,0.4)] hover:bg-white transition-all disabled:opacity-50"
        >
          {status === "loading" ? "ENVIANDO..." : "ENVIAR SOLICITUD"}
        </button>
      </form>
    </div>
  );
}
