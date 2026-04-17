"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const amenities = [
  { label: "Academia", src: "/images/Academia.jpg" },
  { label: "Adega", src: "/images/Adega.jpg" },
  { label: "Ateliê", src: "/images/Ateliê.jpg" },
  { label: "Business Center", src: "/images/Bussines Center.jpg" },
  { label: "Home Cinema", src: "/images/Cinema.jpg" },
  { label: "Espaço Beleza", src: "/images/Espaço Beleza.jpg" },
  { label: "Espaço Gourmet", src: "/images/Espaço Gourmet.jpg" },
  { label: "Espaço Kids", src: "/images/Espaço Kids 01.jpg" },
  { label: "Hall de Entrada", src: "/images/Hall.jpg" },
  { label: "Horta", src: "/images/Horta.jpg" },
  { label: "Pet Place", src: "/images/Pet Place.jpg" },
  { label: "Piscina & Solarium", src: "/images/Piscina.jpg" },
  { label: "Praça de Fogo", src: "/images/Praça de Fogo.jpg" },
  { label: "Sala de Jogos", src: "/images/Sala de Jogos.jpg" },
  { label: "Salão de Festas", src: "/images/Salão de Festas.jpg" },
  { label: "Teen Lounge", src: "/images/Teen Lounge.jpg" },
];

export default function AmenitiesGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.1);

  const navigate = (dir: number) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + amenities.length) % amenities.length);
  };

  return (
    <section id="lazer" className="py-20 md:py-28" style={{ background: "#FAF7F2" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-4">
            Lazer completo
          </span>
          <h2 className="font-heading font-semibold text-[#2C2218] mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2 }}>
            21 espaços que transformam o dia a dia
          </h2>
          <p className="text-[#6B5E50] max-w-xl mx-auto">
            Tudo isso integrado à Casa Amarela, o casarão histórico que é o coração do Mirante dos Corais.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {amenities.map((a, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              aria-label={`Ver ${a.label}`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(16px)",
                transition: `all 0.4s ease ${0.05 * i}s`,
              }}
            >
              <Image
                src={a.src}
                alt=""
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 text-white text-sm font-medium">
                {a.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          role="dialog"
          aria-label="Galeria de imagens"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
            onClick={() => setLightbox(null)}
            aria-label="Fechar galeria"
          >
            <X size={28} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2"
            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            aria-label="Imagem anterior"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2"
            onClick={(e) => { e.stopPropagation(); navigate(1); }}
            aria-label="Próxima imagem"
          >
            <ChevronRight size={32} />
          </button>
          <div className="relative w-full max-w-4xl aspect-[16/10]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={amenities[lightbox].src}
              alt={amenities[lightbox].label}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          <p className="absolute bottom-6 text-white font-medium text-lg">
            {amenities[lightbox].label}
          </p>
        </div>
      )}
    </section>
  );
}
