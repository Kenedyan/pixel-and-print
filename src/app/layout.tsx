import type { Metadata } from "next";
import { Inter, Rajdhani, Orbitron, Rubik_Glitch } from "next/font/google";
import Link from "next/link";
import ParticleBackground from "@/components/3d/ParticleBackground";
import FloatingWhatsappBtn from "@/components/common/FloatingWhatsappBtn";
import VideoMascot from "@/components/common/VideoMascot";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const rubikGlitch = Rubik_Glitch({
  variable: "--font-rubik-glitch",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portal Web Corporativo | Servicios Digitales",
  description: "Desarrollo web, redes sociales, soporte, DTF y publicidad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${rajdhani.variable} ${orbitron.variable} ${rubikGlitch.variable} h-full antialiased text-foreground`}
    >
      <body className="min-h-full flex flex-col font-sans relative overflow-x-hidden">
        {/* Background 3D Particles */}
        <ParticleBackground />
        
        <header className="glass-panel sticky top-0 z-50 border-b border-cyber-border">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2 group">
                <VideoMascot />
                <div className="relative flex items-center">
                  <div className="absolute inset-0 bg-neon-cyan/40 blur-2xl rounded-full -z-10 scale-125"></div>
                  <span className="font-glitch text-2xl md:text-3xl tracking-widest cursor-pointer flex items-center transition-colors drop-shadow-[0_0_15px_rgba(0,243,255,0.4)] glitch-wrapper">
                    <span data-text="PIXEL" className="glitch-text text-neon-cyan">
                      PIXEL
                      <span className="glitch-text-extra" aria-hidden="true">PIXEL</span>
                    </span>
                    <span data-text="&PRINT" className="glitch-text text-neon-magenta">
                      &PRINT
                      <span className="glitch-text-extra" aria-hidden="true">&PRINT</span>
                    </span>
                  </span>
                </div>
              </Link>
            </div>
            <nav className="hidden md:flex gap-6 font-medium tracking-wide">
              <Link href="/nosotros" className="hover:text-neon-cyan transition-colors">Nosotros</Link>
              <Link href="/servicios" className="hover:text-neon-cyan transition-colors">Servicios</Link>
              <Link href="/trabajos" className="hover:text-neon-cyan transition-colors">Lo que Hacemos</Link>
              <Link href="/cotizaciones" className="hover:text-neon-cyan transition-colors">Cotizaciones</Link>
              <Link href="/contacto" className="hover:text-neon-cyan transition-colors">Contacto</Link>
              <Link href="/admin" className="hover:text-white transition-colors border border-cyber-border px-3 py-1 rounded-sm hover:border-neon-cyan">Admin</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          {children}
        </main>

        <FloatingWhatsappBtn />

        <footer className="glass-panel mt-12 border-t border-cyber-border py-8 relative z-10">
          <div className="container mx-auto px-4 text-center">
            <p className="font-heading tracking-widest text-sm opacity-70">
              © {new Date().getFullYear()} PIXEL & PRINT. TODOS LOS DERECHOS RESERVADOS.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
