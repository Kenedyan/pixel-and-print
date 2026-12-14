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
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">
          NUESTROS <span className="text-[#2BFF00] text-glow-green">SERVICIOS</span>
        </h1>
        <p className="text-gray-400">Soluciones integrales de tecnología y publicidad para impulsar tu negocio hacia el futuro.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicios.map((s, i) => (
          <Link href={`/servicios/${s.slug}`} key={i} className="block cursor-pointer">
            <div className="glass-panel p-8 rounded-2xl group hover:-translate-y-1.5 transition-all duration-300 h-full">
              <div className={`mb-6 bg-[#081108] border border-[#185C1B] w-16 h-16 rounded-xl flex items-center justify-center transition-colors ${i % 2 === 0 ? "text-[#2BFF00] group-hover:bg-[#2BFF00] group-hover:text-[#030503]" : "text-[#00D4FF] group-hover:bg-[#00D4FF] group-hover:text-[#030503]"}`}>
                {s.icon}
              </div>
              <h3 className="text-xl font-bold font-heading mb-3 text-white group-hover:text-[#2BFF00] transition-colors">{s.titulo}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
