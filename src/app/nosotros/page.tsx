export default function Nosotros() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">
          NUESTRO <span className="text-[#2BFF00] text-glow-green">EQUIPO</span>
        </h1>
        <p className="text-gray-400">Ingeniería digital y producción gráfica unidas bajo un mismo nodo creativo.</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        <div className="glass-panel p-8 rounded-2xl text-center relative overflow-hidden group">
          <div className="w-24 h-24 mx-auto bg-[#081108] rounded-full mb-6 border-2 border-[#00D4FF] shadow-[0_0_18px_rgba(0,212,255,0.3)] flex items-center justify-center font-heading font-bold text-2xl text-[#00D4FF]">
            DB
          </div>
          <h2 className="text-2xl font-bold font-heading mb-2 text-white">David Bautista</h2>
          <p className="text-[#00D4FF] mb-4 font-bold tracking-widest text-sm">ÁREA DE TECNOLOGÍA</p>
          <p className="text-gray-400 text-sm leading-relaxed">
            Especialista en desarrollo web, administración de servidores y soporte técnico avanzado para equipos de cómputo.
          </p>
        </div>
        
        <div className="glass-panel p-8 rounded-2xl text-center relative overflow-hidden group">
          <div className="w-24 h-24 mx-auto bg-[#081108] rounded-full mb-6 border-2 border-[#2BFF00] shadow-[0_0_18px_rgba(43,255,0,0.3)] flex items-center justify-center font-heading font-bold text-2xl text-[#2BFF00]">
            PA
          </div>
          <h2 className="text-2xl font-bold font-heading mb-2 text-white">Pablo Alejandro</h2>
          <p className="text-[#2BFF00] mb-4 font-bold tracking-widest text-sm">ÁREA DE PUBLICIDAD E IMPRESIÓN</p>
          <p className="text-gray-400 text-sm leading-relaxed">
            Experto en impresión DTF, sublimación, diseño de letreros luminosos y campañas de marketing en redes sociales.
          </p>
        </div>
      </div>
    </div>
  );
}
