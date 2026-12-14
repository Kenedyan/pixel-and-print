"use client";

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Decal, useTexture } from '@react-three/drei';

function Mug({ logoUrl }: { logoUrl: string | null }) {
  const texture = useTexture(logoUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&auto=format&fit=crop');

  return (
    <group dispose={null}>
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[1, 1, 2, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.2} />

        {logoUrl && (
          <Decal
            position={[0, 0, 1]}
            rotation={[0, 0, 0]}
            scale={[1, 1, 1]}
            map={texture}
            map-anisotropy={16}
          />
        )}
      </mesh>

      <mesh position={[0.9, 0, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.5, 0.15, 16, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.2} />
      </mesh>
    </group>
  );
}

export default function ProductViewer3D() {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoPreview(url);
    }
  };

  return (
    <div className="glass-panel p-6 md:p-8 rounded-2xl max-w-5xl mx-auto my-10">
      <div className="text-center mb-8">
        <span className="text-xs font-heading tracking-widest uppercase text-[#00D4FF]">
          Laboratorio Interactivo 3D
        </span>
        <h2 className="text-3xl font-heading font-bold text-white mt-2">
          Previsualizador <span className="text-[#2BFF00]">3D</span> de Productos
        </h2>
        <p className="text-gray-400 mt-2 text-sm md:text-base">
          Visualiza tu diseño en 360° antes de imprimir.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-stretch">
        <div className="md:col-span-1 flex flex-col justify-between gap-6">
          <div className="bg-[#081108] p-6 rounded-xl border border-[#185C1B]">
            <h3 className="text-lg font-heading font-bold mb-4 text-[#2BFF00]">Configuración</h3>

            <label className="block text-sm text-gray-300 mb-2">Sube tu Logo (PNG/JPG)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-[#2BFF00] file:text-[#030503] hover:file:bg-[#39FF14] cursor-pointer"
            />

            <p className="text-xs text-gray-400 mt-4 leading-relaxed">
              Tip: Usa una imagen PNG con fondo transparente para simular serigrafía o sublimación con mayor precisión.
            </p>
          </div>

          <Link
            href="/cotizaciones"
            className="w-full text-center bg-[#2BFF00] hover:bg-[#39FF14] text-[#030503] font-bold py-3.5 rounded-md transition-all shadow-[0_0_16px_rgba(43,255,0,0.3)]"
          >
            Cotizar Producto
          </Link>
        </div>

        <div className="md:col-span-2 bg-[#030503] rounded-xl border border-[#185C1B] h-[400px] relative cursor-grab active:cursor-grabbing overflow-hidden">
          <Canvas shadows camera={{ position: [0, 1.5, 4], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />

            <Suspense fallback={null}>
              <Mug logoUrl={logoPreview} />
              <Environment preset="city" />
              <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={10} blur={2} far={4} />
            </Suspense>

            <OrbitControls enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.5} />
          </Canvas>
          <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none">
            <span className="bg-[#081108]/90 border border-[#185C1B] text-[#2BFF00] px-4 py-1.5 rounded-full text-xs tracking-wider font-heading">
              ARRASTRA PARA ROTAR 360°
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
