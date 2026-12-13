import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NeonTextGenerator from "@/components/neon/NeonTextGenerator";
import ProductViewer3D from "@/components/3d/ProductViewer3D";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[80vh] text-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-cyan opacity-5 blur-[150px] rounded-full pointer-events-none -z-10"></div>

      <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 tracking-tighter mt-8">
        LLEVAMOS TU MARCA AL <span className="text-glow-cyan text-neon-cyan block mt-2">SIGUIENTE NIVEL</span>
      </h1>
      
      <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-12 font-light">
        Desarrollo web, estrategias de redes sociales, soporte técnico e impresión de alta calidad. 
        El futuro de tu negocio empieza aquí.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 mb-24">
        <Link href="/servicios" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-cyber-dark bg-neon-cyan rounded-sm overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,243,255,0.6)]">
          <span className="mr-2">EXPLORAR SERVICIOS</span>
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link href="/cotizaciones" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white border border-neon-magenta rounded-sm overflow-hidden transition-all hover:bg-neon-magenta/10 hover:shadow-[0_0_20px_rgba(255,0,60,0.3)]">
          <span>SOLICITAR COTIZACIÓN</span>
        </Link>
      </div>

      <div className="w-full">
        <ProductViewer3D />
        <NeonTextGenerator />
      </div>
    </div>
  );
}
