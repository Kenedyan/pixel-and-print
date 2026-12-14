"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import VideoMascot from "@/components/common/VideoMascot";
import { unlockAdmin } from "@/lib/adminAccess";

const REQUIRED_CLICKS = 7;
const CLICK_RESET_MS = 3000;

const NAV_LINKS = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/trabajos", label: "Lo que Hacemos" },
  { href: "/cotizaciones", label: "Cotizaciones" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const clickCountRef = useRef(0);
  const lastClickTimeRef = useRef(0);

  const handleLogoClick = () => {
    if (showAdmin) return;

    const now = Date.now();
    const nextCount =
      now - lastClickTimeRef.current > CLICK_RESET_MS
        ? 1
        : clickCountRef.current + 1;

    lastClickTimeRef.current = now;

    if (nextCount >= REQUIRED_CLICKS) {
      clickCountRef.current = 0;
      unlockAdmin();
      setShowAdmin(true);
      return;
    }

    clickCountRef.current = nextCount;
  };

  return (
    <header className="sticky top-0 z-50 bg-[#030503]/85 backdrop-blur-md border-b border-[#185C1B]/60">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 group">
          <VideoMascot />
          <Link
            href="/"
            onClick={handleLogoClick}
            className="relative flex items-center select-none touch-manipulation"
          >
            <div className="absolute inset-0 bg-[#2BFF00]/20 blur-2xl rounded-full -z-10 scale-125"></div>
            <span className="font-glitch text-2xl md:text-3xl tracking-widest cursor-pointer flex items-center transition-colors drop-shadow-[0_0_15px_rgba(43,255,0,0.35)] glitch-wrapper">
              <span data-text="PIXEL" className="glitch-text text-white">
                PIXEL
                <span className="glitch-text-extra" aria-hidden="true">PIXEL</span>
              </span>
              <span data-text="&PRINT" className="glitch-text text-[#2BFF00]">
                &amp;PRINT
                <span className="glitch-text-extra" aria-hidden="true">&amp;PRINT</span>
              </span>
            </span>
          </Link>
        </div>

        <nav className="hidden lg:flex gap-7 font-medium tracking-wide text-sm text-gray-300 items-center">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[#2BFF00] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {showAdmin && (
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#00D4FF] hover:text-white transition-colors border border-[#00D4FF]/50 px-3 py-1.5 rounded-md hover:border-[#00D4FF] text-xs font-bold tracking-wider uppercase"
            >
              Admin
            </Link>
          )}

          <Link
            href="/cotizaciones"
            className="hidden sm:inline-flex items-center justify-center bg-[#2BFF00] hover:bg-[#39FF14] text-[#030503] font-bold text-xs md:text-sm px-5 py-2.5 rounded-md tracking-wider transition-all shadow-[0_0_18px_rgba(43,255,0,0.35)] hover:shadow-[0_0_26px_rgba(43,255,0,0.6)]"
          >
            Entrar a la Red
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden text-gray-200 hover:text-[#2BFF00] transition-colors p-2 border border-[#185C1B] rounded-md bg-[#081108]"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-[#185C1B]/70 bg-[#030503]/95 px-4 py-4 flex flex-col gap-3 font-medium tracking-wide">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-gray-300 hover:text-[#2BFF00] transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/cotizaciones"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center bg-[#2BFF00] text-[#030503] font-bold text-sm px-4 py-2.5 rounded-md"
          >
            Entrar a la Red
          </Link>
        </nav>
      )}
    </header>
  );
}
