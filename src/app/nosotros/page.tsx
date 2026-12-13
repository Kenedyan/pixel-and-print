export default function Nosotros() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-heading font-bold mb-12 text-center text-glow-cyan">NUESTRO EQUIPO</h1>
      
      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <div className="glass-panel p-8 rounded-lg text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-neon-cyan/5 group-hover:bg-neon-cyan/10 transition-colors"></div>
          <div className="w-24 h-24 mx-auto bg-cyber-border rounded-full mb-6 border-2 border-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)]"></div>
          <h2 className="text-2xl font-bold font-heading mb-2">David Bautista</h2>
          <p className="text-neon-cyan mb-4 font-bold tracking-widest text-sm">ÁREA DE TECNOLOGÍA</p>
          <p className="text-gray-400 text-sm">
            Especialista en desarrollo web, administración de servidores y soporte técnico avanzado para equipos de cómputo.
          </p>
        </div>
        
        <div className="glass-panel p-8 rounded-lg text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-neon-magenta/5 group-hover:bg-neon-magenta/10 transition-colors"></div>
          <div className="w-24 h-24 mx-auto bg-cyber-border rounded-full mb-6 border-2 border-neon-magenta shadow-[0_0_15px_rgba(255,0,60,0.3)]"></div>
          <h2 className="text-2xl font-bold font-heading mb-2">Pablo Alejandro</h2>
          <p className="text-neon-magenta mb-4 font-bold tracking-widest text-sm">ÁREA DE PUBLICIDAD E IMPRESIÓN</p>
          <p className="text-gray-400 text-sm">
            Experto en impresión DTF, sublimación, diseño de letreros luminosos y campañas de marketing en redes sociales.
          </p>
        </div>
      </div>
    </div>
  );
}
