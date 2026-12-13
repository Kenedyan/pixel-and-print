import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";

// Base de datos de servicios
const serviciosDB: Record<string, any> = {
  "desarrollo-web": {
    titulo: "Desarrollo Web y Apps",
    descLarga: "Creamos experiencias digitales inmersivas. Desde sitios web corporativos hasta complejas tiendas en línea y aplicaciones a medida. Utilizamos las tecnologías más modernas del mercado (React, Next.js, bases de datos en tiempo real) para asegurar que tu plataforma no solo se vea increíble, sino que también sea rápida y segura.",
    imagenes: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80"
    ]
  },
  "redes-sociales": {
    titulo: "Gestión de Redes Sociales",
    descLarga: "Impulsamos tu marca en el mundo digital. Desarrollamos estrategias de contenido, campañas publicitarias de alto impacto (Facebook Ads, Instagram, TikTok) y gestionamos tu comunidad para convertir seguidores en clientes leales. Todo respaldado por análisis de datos.",
    imagenes: [
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
      "https://images.unsplash.com/photo-1557838923-2985c318be48?w=800&q=80",
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&q=80"
    ]
  },
  "soporte-tecnico": {
    titulo: "Soporte Técnico Especializado",
    descLarga: "Mantén tu empresa funcionando sin interrupciones. Ofrecemos mantenimiento preventivo y correctivo para computadoras, instalación de redes estructuradas, configuración de servidores y recuperación de datos. Servicio rápido y profesional.",
    imagenes: [
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=80",
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
      "https://images.unsplash.com/photo-1629707323869-90d2da2834b1?w=800&q=80"
    ]
  },
  "impresion-dtf": {
    titulo: "Impresión DTF Textil",
    descLarga: "La revolución de la impresión textil (Direct to Film). Logramos estampados vibrantes, duraderos y flexibles sobre cualquier tipo de tela (algodón, poliéster, mezclas) sin importar el color de la prenda. Ideal para marcas de ropa, uniformes corporativos y personalización.",
    imagenes: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      "https://images.unsplash.com/photo-1588722511451-b8d414264627?w=800&q=80"
    ]
  },
  "sublimacion": {
    titulo: "Sublimación Profesional",
    descLarga: "Personalizamos todo tipo de artículos promocionales con calidad fotográfica. Desde tazas mágicas y termos, hasta mousepads y playeras de poliéster. La tinta se funde con el material garantizando que el diseño nunca se despintará.",
    imagenes: [
      "https://images.unsplash.com/photo-1577741314755-048d8525d31e?w=800&q=80",
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
      "https://images.unsplash.com/photo-1618428586940-2782b7cf5e40?w=800&q=80"
    ]
  },
  "letreros-luminosos": {
    titulo: "Letreros Neón y Acrílico",
    descLarga: "Hacemos brillar tu negocio literalmente. Fabricamos espectaculares letreros de Neón Flex LED sobre bases de acrílico transparente o de color. Son seguros, de bajo consumo energético y perfectos para crear ambientes instagrameables en locales, bares o habitaciones.",
    imagenes: [
      "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=800&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800&q=80"
    ]
  }
};

// Componentes de Hero Animados
const MatrixCodeHero = ({ bgImage }: { bgImage: string | null }) => (
  <div className="relative w-full h-[400px] overflow-hidden rounded-xl border border-neon-cyan/50 mb-12 flex items-center justify-center bg-black">
    <div className="absolute inset-0 opacity-40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bgImage || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80"} alt="Programación" className="w-full h-full object-cover" />
    </div>
    <div className="absolute inset-0 bg-matrix-effect opacity-70"></div>
    <div className="relative z-10 text-center p-8 bg-black/60 backdrop-blur-sm rounded-xl border border-neon-cyan max-w-2xl">
      <h2 className="text-3xl font-heading font-bold text-neon-cyan mb-4">Creamos webs modernas con IA a tu medida</h2>
      <p className="text-gray-300">Desarrollo a medida, rápido y enfocado en resultados.</p>
    </div>
  </div>
);

const SocialMediaHero = ({ bgImage }: { bgImage: string | null }) => (
  <div className="relative w-full h-[400px] overflow-hidden rounded-xl border border-neon-magenta/50 mb-12 flex items-center justify-center bg-black">
    <div className="absolute inset-0 opacity-40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bgImage || "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80"} alt="Redes Sociales" className="w-full h-full object-cover" />
    </div>
    <div className="absolute top-10 left-10 animate-float bg-blue-600 p-3 rounded-full text-white font-bold shadow-[0_0_15px_blue]">👍 Like</div>
    <div className="absolute top-1/4 left-1/3 animate-float-delay bg-red-500 p-3 rounded-full text-white font-bold shadow-[0_0_15px_red] text-xs">❤️</div>
    <div className="absolute bottom-10 right-10 animate-float-delay bg-pink-500 p-3 rounded-full text-white font-bold shadow-[0_0_15px_pink]">❤️ Corazón</div>
    <div className="absolute top-1/4 right-1/4 animate-bounce-slow bg-neon-cyan text-black p-3 rounded-full font-bold shadow-[0_0_15px_cyan]">💬 +10 Leads</div>
    <div className="absolute bottom-1/4 left-1/4 animate-bounce-slow bg-purple-600 p-2 rounded-full text-white shadow-[0_0_15px_purple] text-sm text-center">✨ Share</div>
    
    <div className="relative z-10 text-center p-8 bg-black/60 backdrop-blur-sm rounded-xl border border-neon-magenta max-w-2xl">
      <h2 className="text-3xl font-heading font-bold text-neon-magenta mb-4">Creamos publicidad para tu marca</h2>
      <p className="text-gray-300">Generamos leads y clientes altamente interesados.</p>
    </div>
  </div>
);

const TechSupportHero = ({ bgImage }: { bgImage: string | null }) => (
  <div className="relative w-full h-[400px] overflow-hidden rounded-xl border border-blue-500/50 mb-12 flex items-center justify-center bg-black">
    <div className="absolute inset-0 opacity-40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bgImage || "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=1200&q=80"} alt="Soporte" className="w-full h-full object-cover" />
    </div>
    <div className="absolute inset-0 bg-scan-effect"></div>
    <div className="relative z-10 text-center p-8 bg-black/60 backdrop-blur-sm rounded-xl border border-blue-500 max-w-2xl">
      <h2 className="text-3xl font-heading font-bold text-blue-400 mb-4">Formateamos, respaldamos, instalamos programas y digitalizamos fotos</h2>
      <p className="text-gray-300">Tu equipo como nuevo, optimizado y seguro.</p>
    </div>
  </div>
);

const DtfHero = ({ bgImage }: { bgImage: string | null }) => (
  <div className="relative w-full h-[400px] overflow-hidden rounded-xl border border-yellow-500/50 mb-12 flex items-center justify-center bg-black">
    <div className="absolute inset-0 opacity-40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bgImage || "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=1200&q=80"} alt="DTF" className="w-full h-full object-cover" />
    </div>
    {/* Efecto de cabezal de impresión pasando de lado a lado */}
    <div className="absolute top-0 left-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent animate-print-head shadow-[0_0_20px_cyan]"></div>
    
    <div className="relative z-10 text-center p-8 bg-black/60 backdrop-blur-sm rounded-xl border border-yellow-500 max-w-2xl">
      <h2 className="text-3xl font-heading font-bold text-yellow-400 mb-4">Alta Calidad en Impresión Textil DTF</h2>
      <p className="text-gray-300">Colores vibrantes en algodón y poliéster sin límites.</p>
    </div>
  </div>
);

const SublimacionHero = ({ bgImage }: { bgImage: string | null }) => (
  <div className="relative w-full h-[400px] overflow-hidden rounded-xl border border-purple-500/50 mb-12 flex items-center justify-center bg-black">
    <div className="absolute inset-0 opacity-40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bgImage || "https://images.unsplash.com/photo-1577741314755-048d8525d31e?w=1200&q=80"} alt="Sublimación" className="w-full h-full object-cover" />
    </div>
    {/* Efecto de vapor/calor ondulante */}
    <div className="absolute inset-0 bg-heat-effect opacity-30 mix-blend-screen"></div>
    
    <div className="relative z-10 text-center p-8 bg-black/60 backdrop-blur-sm rounded-xl border border-purple-500 max-w-2xl">
      <h2 className="text-3xl font-heading font-bold text-purple-400 mb-4">Sublimación Profesional</h2>
      <p className="text-gray-300">Termos, tazas, playeras. Calidad fotográfica inborrable.</p>
    </div>
  </div>
);

const NeonHero = ({ bgImage }: { bgImage: string | null }) => (
  <div className="relative w-full h-[400px] overflow-hidden rounded-xl border border-neon-green/50 mb-12 flex items-center justify-center bg-black">
    <div className="absolute inset-0 opacity-30">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bgImage || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80"} alt="Neón" className="w-full h-full object-cover" />
    </div>
    <div className="relative z-10 text-center p-8 max-w-2xl">
      <h2 className="text-5xl font-heading font-bold text-neon-green animate-neon-flicker mb-4">LETREROS QUE BRILLAN</h2>
      <p className="text-gray-300 bg-black/60 p-4 rounded backdrop-blur">Ilumina tu local con espectaculares letreros personalizados.</p>
    </div>
  </div>
);

const DefaultHero = ({ titulo, bgImage }: { titulo: string, bgImage: string | null }) => (
  <div className="relative w-full h-[300px] overflow-hidden rounded-xl border border-cyber-border mb-12 flex items-center justify-center bg-black">
    <div className="absolute inset-0 opacity-40">
      {bgImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={bgImage} alt="Hero Default" className="w-full h-full object-cover" />
      )}
    </div>
    <div className="relative z-10 text-center p-8 bg-black/60 backdrop-blur-sm rounded-xl">
      <h2 className="text-4xl font-heading font-bold text-white text-center">{titulo}</h2>
    </div>
  </div>
);

export default async function ServicioDetalle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const servicio = serviciosDB[slug];

  if (!servicio) {
    notFound();
  }

  // Fetch imágenes dinámicas
  const { data } = await supabase.from('service_content').select('images, hero_image').eq('slug', slug).maybeSingle();
  const dynamicImages = data?.images || [];
  const heroImage = data?.hero_image || null;
  
  // Usar dinámicas si existen, sino usar las por defecto
  const imagesToUse = dynamicImages.length > 0 ? dynamicImages : servicio.imagenes;

  const renderHero = () => {
    switch (slug) {
      case 'desarrollo-web': return <MatrixCodeHero bgImage={heroImage} />;
      case 'redes-sociales': return <SocialMediaHero bgImage={heroImage} />;
      case 'soporte-tecnico': return <TechSupportHero bgImage={heroImage} />;
      case 'impresion-dtf': return <DtfHero bgImage={heroImage} />;
      case 'sublimacion': return <SublimacionHero bgImage={heroImage} />;
      case 'letreros-luminosos': return <NeonHero bgImage={heroImage} />;
      default: return <DefaultHero titulo={servicio.titulo} bgImage={heroImage} />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-8">
        <Link href="/servicios" className="inline-flex items-center gap-2 text-neon-cyan hover:text-white transition-colors font-bold bg-cyber-dark px-4 py-2 rounded border border-cyber-border">
          <ArrowLeft size={20} /> VOLVER AL MENÚ
        </Link>
        <Link href="/cotizaciones" className="inline-flex items-center gap-2 bg-neon-magenta text-white font-bold px-6 py-2 rounded hover:shadow-[0_0_15px_#ff003c] transition-all">
          COTIZAR AHORA
        </Link>
      </div>

      {renderHero()}
      
      <div className="glass-panel p-8 md:p-12 rounded-xl border border-cyber-border/50">
        <h1 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-glow-cyan text-neon-cyan">{servicio.titulo}</h1>
        <p className="text-lg text-gray-300 mb-12 max-w-4xl leading-relaxed">
          {servicio.descLarga}
        </p>

        <h3 className="text-2xl font-heading font-bold mb-6 text-white">Galería de Trabajos</h3>
        {imagesToUse.length === 0 ? (
          <div className="text-gray-500 italic">No hay imágenes disponibles. Súbelas desde el panel de administrador.</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {imagesToUse.map((img: string, i: number) => (
              <div key={i} className="relative h-64 rounded-lg overflow-hidden group border border-cyber-border/30 hover:border-neon-magenta transition-colors">
                <div className="absolute inset-0 bg-cyber-dark/20 z-10 group-hover:bg-transparent transition-colors"></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={img} 
                  alt={`${servicio.titulo} - Ejemplo ${i + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
