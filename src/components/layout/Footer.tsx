"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, Mail, MessageCircle, Share2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <footer className="mt-20 border-t border-[#185C1B]/70 bg-[#030503]/90 relative z-10">
      <div className="container mx-auto px-4 pt-14 pb-10">
        {/* Pre-footer Strip ("Join the Cyber Network") */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-[#185C1B]/60">
          <div>
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
              Únete a <span className="text-[#2BFF00]">Pixel &amp; Print</span>
            </h3>
            <p className="text-gray-400 text-sm mt-1">
              Recibe promociones de impresión, lanzamientos web y novedades digitales.
            </p>
          </div>

          <form onSubmit={handleNewsletter} className="flex w-full md:w-auto gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (joined) setJoined(false);
              }}
              placeholder={joined ? "¡Registrado en la red!" : "Ingresa tu correo"}
              className="flex-1 md:w-72 bg-[#081108] border border-[#185C1B] text-white text-sm px-4 py-3 rounded-md outline-none focus:border-[#2BFF00] transition-colors"
            />
            <button
              type="submit"
              className="bg-[#2BFF00] hover:bg-[#39FF14] text-[#030503] font-bold text-sm px-6 py-3 rounded-md transition-all shadow-[0_0_16px_rgba(43,255,0,0.3)] shrink-0"
            >
              Unirme
            </button>
          </form>
        </div>

        {/* 4-Column Footer */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-b border-[#185C1B]/50">
          <div>
            <Link href="/" className="font-glitch text-2xl tracking-widest inline-flex items-center">
              <span className="text-white">PIXEL</span>
              <span className="text-[#2BFF00]">&amp;PRINT</span>
            </Link>
            <p className="text-gray-400 text-sm mt-4 leading-relaxed">
              Estudio híbrido de ingeniería web, marketing digital, soporte técnico e impresión publicitaria de alto impacto.
            </p>
          </div>

          <div>
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-4">
              Servicios
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="/servicios/desarrollo-web" className="hover:text-[#2BFF00] transition-colors">Desarrollo Web</Link></li>
              <li><Link href="/servicios/redes-sociales" className="hover:text-[#2BFF00] transition-colors">Redes Sociales</Link></li>
              <li><Link href="/servicios/impresion-dtf" className="hover:text-[#2BFF00] transition-colors">Impresión DTF</Link></li>
              <li><Link href="/servicios/letreros-luminosos" className="hover:text-[#2BFF00] transition-colors">Letreros Neón</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-4">
              Explorar
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="/nosotros" className="hover:text-[#2BFF00] transition-colors">Nosotros</Link></li>
              <li><Link href="/trabajos" className="hover:text-[#2BFF00] transition-colors">Lo que Hacemos</Link></li>
              <li><Link href="/cotizaciones" className="hover:text-[#2BFF00] transition-colors">Cotizaciones</Link></li>
              <li><Link href="/contacto" className="hover:text-[#2BFF00] transition-colors">Soporte y Contacto</Link></li>
            </ul>
          </div>

          <div className="bg-[#081108] border border-[#185C1B] rounded-xl p-5">
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-3">
              Nodo de Contacto
            </h4>
            <div className="space-y-2 text-xs text-gray-300">
              <p><span className="text-[#2BFF00]">Email:</span> hola@pixelandprint.mx</p>
              <p><span className="text-[#2BFF00]">Tel:</span> +52 555 123 4567</p>
              <p><span className="text-[#00D4FF]">Nodo:</span> San Cristóbal de las Casas, Chiapas</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Icons */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-heading tracking-widest text-xs text-gray-500">
            © {new Date().getFullYear()} PIXEL &amp; PRINT. TODOS LOS DERECHOS RESERVADOS.
          </p>

          <div className="flex items-center gap-3">
            <Link
              href="/trabajos"
              aria-label="Portafolio"
              className="w-9 h-9 rounded-md border border-[#185C1B] bg-[#081108] flex items-center justify-center text-[#2BFF00] hover:border-[#2BFF00] hover:shadow-[0_0_12px_rgba(43,255,0,0.4)] transition-all"
            >
              <Globe size={16} />
            </Link>
            <Link
              href="/servicios"
              aria-label="Redes"
              className="w-9 h-9 rounded-md border border-[#185C1B] bg-[#081108] flex items-center justify-center text-[#2BFF00] hover:border-[#2BFF00] hover:shadow-[0_0_12px_rgba(43,255,0,0.4)] transition-all"
            >
              <Share2 size={16} />
            </Link>
            <Link
              href="/cotizaciones"
              aria-label="Cotizar"
              className="w-9 h-9 rounded-md border border-[#185C1B] bg-[#081108] flex items-center justify-center text-[#2BFF00] hover:border-[#2BFF00] hover:shadow-[0_0_12px_rgba(43,255,0,0.4)] transition-all"
            >
              <MessageCircle size={16} />
            </Link>
            <Link
              href="/contacto"
              aria-label="Contacto"
              className="w-9 h-9 rounded-md border border-[#185C1B] bg-[#081108] flex items-center justify-center text-[#00D4FF] hover:border-[#00D4FF] hover:shadow-[0_0_12px_rgba(0,212,255,0.4)] transition-all"
            >
              <Mail size={16} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
