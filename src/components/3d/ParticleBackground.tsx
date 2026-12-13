"use client";

import { useEffect, useRef } from 'react';

class Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  color: string;
  density: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.baseX = x;
    this.baseY = y;
    this.size = Math.random() * 2 + 1;
    // Alternar entre cian y magenta
    this.color = Math.random() > 0.5 ? '#00f0ff' : '#ff007f';
    this.density = (Math.random() * 30) + 1;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = this.color;
    // Efecto neón
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fill();
    
    // Resetear sombra para no afectar otras cosas
    ctx.shadowBlur = 0;
  }

  update(mouse: { x: number; y: number; radius: number }) {
    // Calcular distancia entre cursor y partícula
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Fuerza de repulsión
    if (distance < mouse.radius) {
      // Fuerza proporcional a la distancia (más cerca = más fuerza)
      const forceDirectionX = dx / distance;
      const forceDirectionY = dy / distance;
      const force = (mouse.radius - distance) / mouse.radius;
      
      const directionX = forceDirectionX * force * this.density;
      const directionY = forceDirectionY * force * this.density;
      
      this.x -= directionX;
      this.y -= directionY;
    } else {
      // Fuerza elástica (spring) para volver a la posición base
      if (this.x !== this.baseX) {
        const dxBase = this.x - this.baseX;
        this.x -= dxBase / 10;
      }
      if (this.y !== this.baseY) {
        const dyBase = this.y - this.baseY;
        this.y -= dyBase / 10;
      }
    }
  }
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particleArray: Particle[] = [];
    
    // Escuchar el movimiento en la ventana para que los "pointer-events: none" no afecten
    const mouse = {
      x: -1000,
      y: -1000,
      radius: 120 // Radio de interacción (120px)
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      particleArray = [];
      const numberOfParticles = (canvas.width * canvas.height) / 8000; // Densidad de partículas
      
      for (let i = 0; i < numberOfParticles; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particleArray.push(new Particle(x, y));
      }
    };

    const animate = () => {
      // Limpiar el canvas con cierta transparencia para crear rastro sutil
      ctx.fillStyle = 'rgba(5, 5, 5, 1)'; // Coincide con --background
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particleArray.length; i++) {
        particleArray[i].update(mouse);
        particleArray[i].draw(ctx);
        
        // Interconectar con líneas finas las que están cerca
        for (let j = i; j < particleArray.length; j++) {
          const dx = particleArray[i].x - particleArray[j].x;
          const dy = particleArray[i].y - particleArray[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) { // Distancia de conexión
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 240, 255, ${1 - (distance/100)})`; // Opacidad basada en distancia
            ctx.lineWidth = 0.5;
            ctx.moveTo(particleArray[i].x, particleArray[i].y);
            ctx.lineTo(particleArray[j].x, particleArray[j].y);
            ctx.stroke();
            ctx.closePath();
          }
        }
      }
      
      requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: -1
      }}
    />
  );
}
