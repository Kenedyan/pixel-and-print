import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Layers,
  Lightbulb,
  Megaphone,
  Monitor,
  Printer,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import NeonTextGenerator from "@/components/neon/NeonTextGenerator";
import ProductViewer3D from "@/components/3d/ProductViewer3D";
import FAQSection from "@/components/home/FAQSection";

const ECOSYSTEM_CHIPS = [
  "Desarrollo Web & Apps",
  "Impresión DTF & Textil",
  "Letreros Neón Flex",
  "Soporte Tecnológico",
];

const PARTNER_BADGES = [
  "NEXT.JS CORE",
  "DTF PRO HD",
  "NEON FLEX LED",
  "3D STUDIO",
  "SUBLIMACIÓN 4K",
];

const HUB_LEFT = [
  {
    title: "Desarrollo Web a Medida",
    desc: "Sitios corporativos, catálogos y sistemas en tiempo real construidos con arquitectura rápida y moderna.",
    icon: Monitor,
    href: "/servicios/desarrollo-web",
  },
  {
    title: "Marketing & Redes",
    desc: "Campañas visuales y contenido estratégico diseñado para convertir visitantes en clientes reales.",
    icon: Megaphone,
    href: "/servicios/redes-sociales",
  },
];

const HUB_RIGHT = [
  {
    title: "Letreros Neón & Acrílico",
    desc: "Fabricación luminosa personalizada en Neón Flex LED para destacar locales, estudios y oficinas.",
    icon: Lightbulb,
    href: "/servicios/letreros-luminosos",
  },
  {
    title: "DTF, Tazas & Uniformes",
    desc: "Estampado textil de alta resistencia, sublimación fotográfica y artículos promocionales.",
    icon: Printer,
    href: "/servicios/impresion-dtf",
  },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 pb-12">
      {/* 1. HERO SECTION (Teo.AI 3-Column Neural Grid Style) */}
      <section className="relative pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[620px] h-[420px] bg-[#2BFF00]/15 blur-[140px] rounded-full pointer-events-none -z-10"></div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold text-center tracking-tight uppercase leading-[1.05] mb-12">
          <span className="text-white">ENTRA A </span>
          <span className="text-[#2BFF00] text-glow-green">PIXEL &amp; PRINT</span>
        </h1>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Flank */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white leading-tight">
                Reprogramando la <span className="text-[#2BFF00]">Presencia Visual</span>
              </h2>
              <p className="text-gray-400 text-sm md:text-base mt-3 leading-relaxed">
                Fusionamos ingeniería web, campañas digitales, soporte técnico e impresión publicitaria en una sola plataforma creativa.
              </p>
            </div>

            {/* HUD Leader Line + Overlapping Avatar Badges */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {["PX", "3D", "DTF", "WEB"].map((tag, i) => (
                  <span
                    key={tag}
                    className={`w-9 h-9 rounded-full border-2 border-[#030503] flex items-center justify-center text-[10px] font-heading font-bold ${
                      i % 2 === 0
                        ? "bg-[#0B260D] text-[#2BFF00] ring-1 ring-[#2BFF00]/60"
                        : "bg-[#081A24] text-[#00D4FF] ring-1 ring-[#00D4FF]/60"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="hidden sm:flex items-center flex-1">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-[#2BFF00]/70 to-[#2BFF00]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2BFF00] shadow-[0_0_10px_#2BFF00]"></span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1 text-[#F59E0B]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="#F59E0B" strokeWidth={0} />
                ))}
              </div>
              <p className="text-xs text-gray-400">
                Confiado por <span className="text-white font-semibold">+150 Marcas y Negocios</span>
              </p>
            </div>
          </div>

          {/* Center 3D Cybernetic Bust / Robot */}
          <div className="lg:col-span-4 flex justify-center relative">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
              <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(43,255,0,0.32)_0%,rgba(0,212,255,0.12)_45%,transparent_72%)] blur-2xl"></div>
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#185C1B] bg-[#081108] shadow-[0_0_45px_rgba(43,255,0,0.18)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/robot_base.jpg"
                  alt="Núcleo Cyber Pixel & Print"
                  className="w-full h-full object-cover object-top brightness-95 contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030503] via-[#2BFF00]/10 to-transparent mix-blend-screen pointer-events-none"></div>
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030503] to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-heading tracking-widest text-[#2BFF00]/90">
                  <span>NODO // P&amp;P-01</span>
                  <span className="text-[#00D4FF]">ONLINE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Flank (HUD Status Card + CTA) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center w-14">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2BFF00] shadow-[0_0_10px_#2BFF00]"></span>
                <span className="h-[1px] flex-1 bg-gradient-to-r from-[#2BFF00] to-[#185C1B]"></span>
              </div>

              <div className="flex-1 glass-panel rounded-xl p-5">
                <span className="text-[11px] font-heading uppercase tracking-widest text-gray-400">
                  Estado del Sistema
                </span>
                <div className="text-4xl font-heading font-bold text-[#2BFF00] text-glow-green mt-1">
                  150+
                </div>
                <p className="text-xs text-gray-300 mt-1">
                  Proyectos digitales e impresos entregados
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Desde páginas web interactivas y letreros neón hasta estampado DTF de máxima durabilidad. El futuro de tu marca empieza hoy.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/servicios"
                className="inline-flex items-center justify-center gap-2 bg-[#2BFF00] hover:bg-[#39FF14] text-[#030503] font-bold px-6 py-3.5 rounded-md transition-all shadow-[0_0_20px_rgba(43,255,0,0.35)] hover:shadow-[0_0_30px_rgba(43,255,0,0.6)]"
              >
                <span>Explorar Servicios</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/cotizaciones"
                className="inline-flex items-center justify-center px-6 py-3.5 font-bold text-white border border-[#2BFF00]/60 bg-[#081108] rounded-md hover:border-[#2BFF00] hover:text-[#2BFF00] transition-all"
              >
                Cotizar Proyecto
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-14 pt-8 border-t border-[#185C1B]/50 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-heading font-bold text-[#2BFF00] text-glow-green">
              150+
            </div>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Marcas Impulsadas</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-heading font-bold text-[#00D4FF] text-glow-cyan">
              6+
            </div>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Áreas Pixel &amp; Print</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-heading font-bold text-[#2BFF00] text-glow-green">
              99.8%
            </div>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Estabilidad y Calidad</p>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY / TECH STRIP */}
      <section className="py-6">
        <div className="bg-[#081108]/90 border border-[#185C1B]/80 rounded-2xl px-6 py-6 text-center">
          <p className="text-xs uppercase tracking-widest font-heading text-gray-400 mb-5">
            Tecnología &amp; Producción con
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {PARTNER_BADGES.map((badge) => (
              <span
                key={badge}
                className="font-heading font-bold text-sm md:text-base tracking-widest text-gray-500 hover:text-[#2BFF00] transition-colors"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DISCOVER THE CYBER TECHNOLOGY BANNER */}
      <section className="py-12">
        <div className="cyber-banner-surface rounded-2xl p-6 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl border border-[#185C1B] bg-[#030503]/80 flex items-center justify-center overflow-hidden p-4">
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(43,255,0,0.22),rgba(0,212,255,0.08),transparent_70%)]"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mascota.png"
                alt="Mascota Pixel & Print"
                className="relative z-10 w-52 h-52 object-contain drop-shadow-[0_0_24px_rgba(43,255,0,0.45)] animate-float"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight">
              Descubre la Tecnología{" "}
              <span className="text-[#2BFF00]">Pixel &amp; Print</span>
            </h2>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              Creamos identidades completas que funcionan igual de bien en pantalla y en físico: plataformas web ultrarrápidas, automatización, soporte especializado, neón flex y estampado de nivel industrial.
            </p>

            <div className="flex flex-wrap gap-3">
              {ECOSYSTEM_CHIPS.map((chip) => (
                <Link
                  key={chip}
                  href="/servicios"
                  className="px-4 py-2 rounded-full border border-[#2BFF00]/50 bg-[#081108] text-xs md:text-sm font-medium text-gray-200 hover:border-[#2BFF00] hover:text-[#2BFF00] transition-colors"
                >
                  {chip}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. NEXT-GENERATION ASYMMETRIC 3-CARD SECTION */}
      <section className="py-12">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight">
            Tecnología y Publicidad{" "}
            <span className="text-[#2BFF00]">Cyberpunk</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm md:text-base">
            Infraestructura digital y producción gráfica diseñadas para marcas que quieren destacar.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Featured Wide Card */}
          <div className="lg:col-span-6 glass-panel rounded-2xl p-8 flex flex-col justify-between min-h-[280px] relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-56 h-56 rounded-full bg-[#2BFF00]/15 blur-3xl pointer-events-none"></div>
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-[#2BFF00] mb-3">
                <Cpu size={15} /> Núcleo Digital
              </span>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
                Plataforma Web &amp; Sistemas
              </h3>
              <p className="text-gray-400 text-sm md:text-base mt-3 max-w-md leading-relaxed">
                Landing pages, tiendas en línea, paneles administrativos y experiencias interactivas con Next.js y bases de datos en tiempo real.
              </p>
            </div>
            <Link
              href="/servicios/desarrollo-web"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2BFF00] hover:text-white transition-colors"
            >
              Ver más <ArrowRight size={16} />
            </Link>
          </div>

          {/* Vertical Card 1 */}
          <div className="lg:col-span-3 glass-panel rounded-2xl p-7 flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#081108] border border-[#2BFF00]/40 flex items-center justify-center text-[#2BFF00] mb-5">
                <Zap size={22} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">
                Impresión DTF &amp; Sublimación
              </h3>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                Colores intensos, adherencia duradera y acabados fotográficos en textiles, tazas y termos.
              </p>
            </div>
            <Link
              href="/servicios/impresion-dtf"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2BFF00] hover:text-white transition-colors"
            >
              Ver más <ArrowRight size={16} />
            </Link>
          </div>

          {/* Vertical Card 2 */}
          <div className="lg:col-span-3 glass-panel rounded-2xl p-7 flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#081108] border border-[#00D4FF]/40 flex items-center justify-center text-[#00D4FF] mb-5">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">
                Soporte &amp; Redes Cyber
              </h3>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                Mantenimiento de cómputo, optimización de equipos, respaldos y seguridad tecnológica.
              </p>
            </div>
            <Link
              href="/servicios/soporte-tecnico"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#00D4FF] hover:text-white transition-colors"
            >
              Ver más <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. BUILDING THE DIGITAL ERA 2x2 HUB */}
      <section className="py-14">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            Construyendo la Era <span className="text-[#2BFF00]">Pixel &amp; Print</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm md:text-base">
            Cada módulo de nuestro estudio trabaja conectado para escalar tu marca en línea y en físico.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 space-y-6">
            {HUB_LEFT.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="block glass-panel rounded-2xl p-6 group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-lg bg-[#081108] border border-[#185C1B] flex items-center justify-center text-[#2BFF00] group-hover:border-[#2BFF00]">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-[#2BFF00] transition-colors">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
                </Link>
              );
            })}
          </div>

          <div className="lg:col-span-4 flex justify-center py-4">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-[#185C1B] bg-[#081108]/90 flex items-center justify-center shadow-[0_0_50px_rgba(43,255,0,0.18)]">
              <div className="absolute inset-3 rounded-full border border-dashed border-[#00D4FF]/40"></div>
              <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(43,255,0,0.28),transparent_70%)]"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mascota.png"
                alt="Núcleo Mascota Pixel & Print"
                className="relative z-10 w-44 h-44 object-contain drop-shadow-[0_0_24px_rgba(0,212,255,0.5)]"
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            {HUB_RIGHT.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="block glass-panel rounded-2xl p-6 group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-lg bg-[#081108] border border-[#185C1B] flex items-center justify-center text-[#00D4FF] group-hover:border-[#2BFF00] group-hover:text-[#2BFF00]">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-[#2BFF00] transition-colors">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE 3D & NEON STUDIO (Existing Interactive Elements Preserved) */}
      <section className="py-8">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#185C1B] bg-[#081108] text-xs font-heading text-[#00D4FF] mb-3">
            <Layers size={14} /> Herramientas en Tiempo Real
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
            Diseña y Previsualiza <span className="text-[#2BFF00]">Al Instante</span>
          </h2>
        </div>

        <ProductViewer3D />
        <NeonTextGenerator />
      </section>

      {/* 7. FAQ ACCORDION */}
      <FAQSection />

      {/* 8. BOTTOM CTA BANNER */}
      <section className="py-8">
        <div className="cyber-banner-surface rounded-2xl px-6 py-14 md:py-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(43,255,0,0.14),transparent_65%)] pointer-events-none"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-[#2BFF00]">
              <Sparkles size={14} /> Protocolo Activo
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight">
              Entra a la Nueva Generación de{" "}
              <span className="text-[#2BFF00]">Tu Marca</span>
            </h2>
            <p className="text-gray-300 text-sm md:text-base">
              Cuéntanos tu proyecto web o de impresión y recibe una propuesta a medida en minutos.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/cotizaciones"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2BFF00] hover:bg-[#39FF14] text-[#030503] font-bold px-8 py-3.5 rounded-md transition-all shadow-[0_0_24px_rgba(43,255,0,0.4)]"
              >
                Solicitar Cotización
              </Link>
              <Link
                href="/trabajos"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 font-bold text-white border border-[#2BFF00]/60 bg-[#081108] rounded-md hover:border-[#2BFF00] hover:text-[#2BFF00] transition-all"
              >
                Ver Portafolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
