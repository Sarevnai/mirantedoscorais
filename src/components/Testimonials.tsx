"use client";

import { useRef } from "react";
import { Star } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const testimonials = [
  {
    quote:
      "Visitamos mais de 10 empreendimentos em Florianópolis. Quando conhecemos a Casa Amarela e a vista da Baía Sul, soubemos que era ali. Não existe nada parecido em Coqueiros.",
    name: "Carolina e Marcos T.",
    role: "Moradores — Apt. 3 dormitórios",
  },
  {
    quote:
      "O que me conquistou foi o lazer. 21 espaços de verdade, não aquele lazer de maquete que depois vira estacionamento. A Adega e a Praça de Fogo são incríveis.",
    name: "Roberto M.",
    role: "Morador — Duplex",
  },
  {
    quote:
      "Como investidor, vi que o Mirante dos Corais é um dos poucos empreendimentos de Coqueiros com diferenciação real. 85% vendido antes da entrega diz tudo.",
    name: "Fernando K.",
    role: "Investidor imobiliário",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.15);

  return (
    <section className="py-20 md:py-28" style={{ background: "#FAF7F2" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-4">
            Quem já escolheu
          </span>
          <h2 className="font-heading font-semibold text-[#2C2218]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2 }}>
            Histórias de quem encontrou seu lugar
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative p-8 bg-white rounded-3xl border border-[#E8E0D6] transition-all duration-300"
              style={{
                boxShadow: inView ? "0 4px 20px rgba(44, 34, 24, 0.06)" : "0 4px 20px rgba(44, 34, 24, 0.06)",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.5s ease ${0.2 * i}s, transform 0.5s ease ${0.2 * i}s`,
              }}
              onMouseEnter={(e) => { if (inView) { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(44, 34, 24, 0.12)"; }}}
              onMouseLeave={(e) => { if (inView) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(44, 34, 24, 0.06)"; }}}
            >
              {/* Decorative quote */}
              <span className="absolute top-4 left-6 text-6xl font-heading text-[#A0704A] opacity-15 leading-none select-none">
                &ldquo;
              </span>

              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} fill="#D4A853" className="text-[#D4A853]" />
                ))}
              </div>

              <p className="text-[#2C2218] leading-relaxed mb-6 relative z-10">{t.quote}</p>

              <div>
                <p className="font-semibold text-[#2C2218]">{t.name}</p>
                <p className="text-sm text-[#786B5D]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
