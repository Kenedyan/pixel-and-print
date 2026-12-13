import type { Metadata } from "next";
import { Inter, Rajdhani, Orbitron, Rubik_Glitch } from "next/font/google";
import ParticleBackground from "@/components/3d/ParticleBackground";
import FloatingWhatsappBtn from "@/components/common/FloatingWhatsappBtn";
import Header from "@/components/layout/Header";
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
        
        <Header />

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
