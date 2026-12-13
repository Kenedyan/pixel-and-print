import { Monitor, Megaphone, Wrench, Printer, Sparkles, Lightbulb } from "lucide-react";
import Link from "next/link";

export default function Servicios() {
  const servicios = [
    { slug: "desarrollo-web", icon: <Monitor size={32} />, titulo: "Desarrollo Web", desc: "Sitios web corporativos, tiendas en línea y aplicaciones web a medida con las últimas tecnologías." },
    { slug: "redes-sociales", icon: <Megaphone size={32} />, titulo: "Redes Sociales", desc: "Gestión de campañas, creación de contenido y estrategias de marketing digital para tu marca." },
    { slug: "soporte-tecnico", icon: <Wrench size={32} />, titulo: "Soporte Técnico", desc: "Mantenimiento preventivo y correctivo para equipos de cómputo y redes empresariales." },
    { slug: "impresion-dtf", icon: <Printer size={32} />, titulo: "Impresión DTF", desc: "Estampados de alta calidad y durabilidad en prendas de cualquier color y composición." },
    { slug: "sublimacion", icon: <Sparkles size={32} />, titulo: "Sublimación", desc: "Personalización de tazas, termos, playeras y artículos promocionales con calidad fotográfica." },
    { slug: "letreros-luminosos", icon: <Lightbulb size={32} />, titulo: "Letreros Luminosos", desc: "Diseño y fabricación de letreros en neón flex y acrílico para destacar tu negocio." },
  ];

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-heading font-bold mb-4 text-center text-glow-cyan">NUESTROS SERVICIOS</h1>
      <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">Soluciones integrales de tecnología y publicidad para impulsar tu negocio hacia el futuro.</p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicios.map((s, i) => (
          <Link href={`/servicios/${s.slug}`} key={i} className="block cursor-pointer">
            <div className="glass-panel p-8 rounded-lg group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,243,255,0.2)] hover:border-neon-cyan h-full">
              <div className="text-neon-cyan mb-6 bg-neon-cyan/10 w-16 h-16 rounded-lg flex items-center justify-center group-hover:bg-neon-cyan group-hover:text-cyber-dark transition-colors">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-neon-cyan transition-colors">{s.titulo}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
