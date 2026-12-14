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
    <header className="glass-panel sticky top-0 z-50 border-b border-cyber-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 group">
            <VideoMascot />
            <Link
              href="/"
              onClick={handleLogoClick}
              className="relative flex items-center select-none touch-manipulation"
            >
              <div className="absolute inset-0 bg-neon-cyan/40 blur-2xl rounded-full -z-10 scale-125"></div>
              <span className="font-glitch text-2xl md:text-3xl tracking-widest cursor-pointer flex items-center transition-colors drop-shadow-[0_0_15px_rgba(0,243,255,0.4)] glitch-wrapper">
                <span data-text="PIXEL" className="glitch-text text-neon-cyan">
                  PIXEL
                  <span className="glitch-text-extra" aria-hidden="true">PIXEL</span>
                </span>
                <span data-text="&PRINT" className="glitch-text text-neon-magenta">
                  &amp;PRINT
                  <span className="glitch-text-extra" aria-hidden="true">&amp;PRINT</span>
                </span>
              </span>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <nav className="hidden md:flex gap-6 font-medium tracking-wide items-center">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-neon-cyan transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {showAdmin && (
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white transition-colors border border-cyber-border px-3 py-1 rounded-sm hover:border-neon-cyan text-sm font-medium tracking-wide"
            >
              Admin
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden text-gray-300 hover:text-neon-cyan transition-colors p-2 border border-cyber-border rounded-sm"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-cyber-border bg-cyber-dark/95 px-4 py-4 flex flex-col gap-3 font-medium tracking-wide">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-neon-cyan transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
