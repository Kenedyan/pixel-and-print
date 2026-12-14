"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const FAQS = [
  {
    num: "01",
    question: "¿Qué servicios combina Pixel & Print para mi negocio?",
    answer:
      "Unimos desarrollo web moderno, gestión de redes sociales y soporte técnico informático con producción física en impresión DTF, sublimación, uniformes y letreros en neón flex.",
  },
  {
    num: "02",
    question: "¿Cómo puedo previsualizar mi diseño o letrero antes de pedirlo?",
    answer:
      "Puedes usar nuestro Previsualizador 3D de Productos para subir tu logo y rotar la vista 360°, o probar el Generador de Letreros Neón para elegir tipografía, color y cotizar directo por WhatsApp.",
  },
  {
    num: "03",
    question: "¿Cualquier cliente puede comentar o reaccionar en el portafolio?",
    answer:
      "Sí. En la sección Lo que Hacemos cualquier visitante puede explorar nuestros proyectos recientes, dar Me gusta y dejar comentarios en tiempo real sin necesidad de registrarse.",
  },
  {
    num: "04",
    question: "¿Cuál es el tiempo de entrega para páginas web o impresión DTF?",
    answer:
      "Los pedidos de impresión DTF, sublimación y promocionales suelen entregarse en pocos días hábiles según volumen, mientras que los sitios web a medida se planifican por etapas con entregas rápidas.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
          Preguntas <span className="text-[#2BFF00]">Frecuentes</span>
        </h2>
        <p className="text-gray-400 mt-3 text-sm md:text-base">
          Respuestas rápidas sobre nuestros flujos de desarrollo digital, impresión y cotizaciones.
        </p>
      </div>

      <div className="max-w-4xl mx-auto border-t border-[#185C1B]/70">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.num} className="border-b border-[#185C1B]/70">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-6 px-2 flex items-start justify-between gap-6 text-left group"
                aria-expanded={isOpen}
              >
                <div className="flex items-start gap-5 md:gap-8">
                  <span className="font-heading font-bold text-lg md:text-xl text-[#2BFF00] shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-lg md:text-xl font-heading font-semibold text-white group-hover:text-[#2BFF00] transition-colors">
                      {item.question}
                    </h3>
                    {isOpen && (
                      <p className="text-gray-400 text-sm md:text-base mt-3 leading-relaxed max-w-2xl">
                        {item.answer}
                      </p>
                    )}
                  </div>
                </div>

                <span className="w-8 h-8 rounded-md border border-[#185C1B] bg-[#081108] flex items-center justify-center text-[#2BFF00] shrink-0 group-hover:border-[#2BFF00] transition-colors">
                  {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
