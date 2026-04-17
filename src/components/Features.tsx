"use client";

import { useRef } from "react";
import Image from "next/image";
import { useInView } from "@/hooks/useInView";

interface FeatureProps {
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  reverse?: boolean;
  mosaic?: { src: string; alt: string }[];
}

function Feature({ title, description, tags, image, alt, reverse, mosaic }: FeatureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.15);

  return (
    <div
      ref={ref}
      className={`grid md:grid-cols-5 gap-8 md:gap-12 items-center transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className={`md:col-span-3 ${reverse ? "md:order-2" : ""}`}>
        {mosaic ? (
          <div className="grid grid-cols-2 gap-3">
            {mosaic.map((m, i) => (
              <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image src={m.src} alt={m.alt} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            ))}
          </div>
        ) : (
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
            <Image src={image} alt={alt} fill className="object-cover hover:scale-[1.03] transition-transform duration-500" sizes="(max-width: 768px) 100vw, 60vw" />
          </div>
        )}
      </div>

      <div className={`md:col-span-2 ${reverse ? "md:order-1" : ""}`}>
        <h3 className="font-heading font-semibold text-xl md:text-2xl text-[#2C2218] mb-4 leading-tight">
          {title}
        </h3>
        <p className="text-[#6B5E50] leading-relaxed mb-5">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs font-medium rounded-full bg-[#E8F4F8] text-[#2E7DA8]"
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 0.3s ease ${0.1 * i + 0.4}s`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="diferenciais" className="py-20 md:py-28" style={{ background: "#FAF7F2" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-4">
            Diferenciais exclusivos
          </span>
          <h2 className="font-heading font-semibold text-[#2C2218]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2 }}>
            Cada detalhe pensado para uma vida extraordinária
          </h2>
        </div>

        <div className="space-y-20 md:space-y-28">
          <Feature
            title="Casa Amarela — História viva ao seu alcance"
            description="Um casarão histórico preservado e transformado em seu espaço privativo de lazer. São 21 ambientes distribuídos em dois pavimentos — da Adega ao Ateliê, do Salão de Festas à Praça de Fogo. Uma experiência que nenhum outro empreendimento pode oferecer."
            tags={["Adega", "Ateliê", "Salão Gourmet", "Salão de Festas", "Espaço Beleza"]}
            image="/images/Piscina.jpg"
            alt="Piscina com a Casa Amarela ao fundo"
          />

          <Feature
            title="A melhor vista de Coqueiros, todo dia"
            description="Acordar com o mar da Baía Sul na janela. Assistir ao pôr do sol da varanda. A apenas 4km do centro de Florianópolis, com a tranquilidade que só Coqueiros oferece."
            tags={["Vista mar", "Coqueiros", "4km do centro"]}
            image="/images/Mirante vista diurna.jpg"
            alt="Vista diurna do Mirante dos Corais com a Baía Sul"
            reverse
          />

          <Feature
            title="Do casal ao duplex, seu espaço ideal"
            description="Apartamentos de 2 dormitórios (59 a 66m²), 3 dormitórios (91 a 92m²) e Duplex de 3 suítes (122 a 200m²). Diferentes momentos de vida, o mesmo padrão de qualidade."
            tags={["2 dorms", "3 dorms", "Duplex 3 suítes"]}
            image="/plants/Planta apto 3 quartos - Final 01.webp"
            alt="Planta do apartamento de 3 quartos"
          />

          <Feature
            title="21 espaços para cada momento da sua vida"
            description="Academia, Cinema, Teen Lounge, Pet Place, Brinquedoteca, Business Center, Horta, Redário, Solarium... Tem espaço para tudo o que você imaginar e para o que ainda nem pensou."
            tags={["Academia", "Cinema", "Pet Place", "Horta", "Teen Lounge", "Business Center"]}
            image=""
            alt=""
            reverse
            mosaic={[
              { src: "/images/Adega.jpg", alt: "Adega" },
              { src: "/images/Praça de Fogo.jpg", alt: "Praça de Fogo" },
              { src: "/images/Sala de Jogos.jpg", alt: "Sala de Jogos" },
              { src: "/images/Espaço Gourmet.jpg", alt: "Espaço Gourmet" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
