"use client";

import { Suspense, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Decal, useTexture } from '@react-three/drei';

function Mug({ logoUrl }: { logoUrl: string | null }) {
  // En un caso real cargaríamos un modelo GLTF con useGLTF
  // Aquí usamos un Cilindro simulando una taza.
  const texture = useTexture(logoUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&auto=format&fit=crop'); // Textura por defecto o logo

  return (
    <group dispose={null}>
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[1, 1, 2, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.2} />
        
        {logoUrl && (
          <Decal
            position={[0, 0, 1]} // Frente del cilindro
            rotation={[0, 0, 0]}
            scale={[1, 1, 1]}
            map={texture}
            map-anisotropy={16}
          />
        )}
      </mesh>
      
      {/* Asa de la taza */}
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
    <div className="glass-panel p-8 rounded-xl max-w-4xl mx-auto my-12">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-heading text-white">Previsualizador 3D de Productos</h2>
        <p className="text-gray-400 mt-2">Visualiza tu diseño en 360° antes de imprimir.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-cyber-dark p-6 rounded border border-cyber-border">
            <h3 className="text-lg font-bold mb-4 text-neon-cyan">Configuración</h3>
            
            <label className="block text-sm text-gray-400 mb-2">Sube tu Logo (PNG/JPG)</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={handleFileUpload}
              className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-neon-cyan file:text-cyber-dark hover:file:bg-cyan-400 cursor-pointer"
            />
            
            <p className="text-xs text-gray-500 mt-4">
              Tip: Usa una imagen PNG con fondo transparente para un mejor resultado simulando serigrafía o sublimación.
            </p>
          </div>
          
          <button className="w-full bg-neon-cyan text-cyber-dark font-bold py-3 rounded hover:bg-cyan-400 transition-colors">
            Cotizar Producto
          </button>
        </div>

        <div className="md:col-span-2 bg-[#050505] rounded-xl border border-cyber-border h-[400px] relative cursor-grab active:cursor-grabbing overflow-hidden">
          <Canvas shadows camera={{ position: [0, 1.5, 4], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            
            <Suspense fallback={null}>
              <Mug logoUrl={logoPreview} />
              <Environment preset="city" />
              <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={10} blur={2} far={4} />
            </Suspense>
            
            <OrbitControls enablePan={false} minPolarAngle={Math.PI/4} maxPolarAngle={Math.PI/1.5} />
          </Canvas>
          <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none">
            <span className="bg-black/50 text-white px-3 py-1 rounded-full text-xs tracking-wider">
              ARRASTRA PARA ROTAR 360°
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
