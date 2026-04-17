"use client";

import { useRef } from "react";
import { MessageCircle, MapPin, Home, Key } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const steps = [
  {
    icon: MessageCircle,
    title: "Converse com um consultor",
    description: "Fale pelo WhatsApp ou telefone e tire todas as suas dúvidas.",
  },
  {
    icon: MapPin,
    title: "Visite o empreendimento",
    description: "Conheça a obra em fase final, a Casa Amarela e a vista.",
  },
  {
    icon: Home,
    title: "Escolha sua unidade",
    description: "2 dorms, 3 dorms ou Duplex — encontre o seu.",
  },
  {
    icon: Key,
    title: "Planeje a mudança",
    description: "Entrega em Agosto de 2026. Seu novo endereço está quase pronto.",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.2);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-4">
            Como conhecer o Mirante
          </span>
          <h2 className="font-heading font-semibold text-[#2C2218]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2 }}>
            Seu novo lar está a poucos passos
          </h2>
        </div>

        <div ref={ref} className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 border-t-2 border-dashed border-[#E8E0D6]" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={i}
                  className="text-center relative"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translateY(0)" : "translateY(20px)",
                    transition: `all 0.5s ease ${0.2 * i}s`,
                  }}
                >
                  <div className="relative z-10 mx-auto w-16 h-16 rounded-full bg-[#E8F4F8] flex items-center justify-center mb-5">
                    <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#2E7DA8] text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </div>
                    <Icon size={24} className="text-[#2E7DA8]" />
                  </div>
                  <h3 className="font-semibold text-[#2C2218] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#6B5E50] leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
