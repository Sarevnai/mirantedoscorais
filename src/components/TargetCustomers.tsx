"use client";

import { useRef } from "react";
import { Users, Heart, Briefcase, TrendingUp } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const profiles = [
  {
    icon: Users,
    bg: "#E8F4F8",
    title: "Famílias em crescimento",
    description: "Quem busca espaço para os filhos crescerem, com lazer completo e segurança — da brinquedoteca ao pet place.",
  },
  {
    icon: Heart,
    bg: "#F5E6C8",
    title: "Casais que buscam upgrade",
    description: "Cansaram do apartamento sem graça e querem um lugar com identidade, vista e experiências de lazer sofisticadas.",
  },
  {
    icon: Briefcase,
    bg: "#E8F4F8",
    title: "Profissionais que trabalham na ilha",
    description: "A 4km do centro, com a tranquilidade de Coqueiros. O melhor dos dois mundos sem enfrentar o trânsito da ilha.",
  },
  {
    icon: TrendingUp,
    bg: "#F5E6C8",
    title: "Investidores atentos",
    description: "Coqueiros é um dos bairros que mais valoriza em Florianópolis. 85% vendido antes da entrega é prova de demanda.",
  },
];

export default function TargetCustomers() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.15);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-4">
            Feito para você
          </span>
          <h2 className="font-heading font-semibold text-[#2C2218] mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2 }}>
            Para quem o Mirante dos Corais é perfeito
          </h2>
          <p className="text-[#6B5E50] max-w-xl mx-auto">
            Diferentes perfis, o mesmo desejo: viver com qualidade, exclusividade e identidade.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {profiles.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={i}
                className="p-6 bg-white rounded-2xl border border-[#E8E0D6] transition-all duration-300 text-center"
                style={{
                  boxShadow: "0 4px 20px rgba(44, 34, 24, 0.06)",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.5s ease ${0.15 * i}s, transform 0.5s ease ${0.15 * i}s`,
                }}
                onMouseEnter={(e) => { if (inView) { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(44, 34, 24, 0.12)"; }}}
                onMouseLeave={(e) => { if (inView) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(44, 34, 24, 0.06)"; }}}
              >
                <div
                  className="mx-auto w-14 h-14 rounded-full flex items-center justify-center mb-4"
                  style={{ background: p.bg }}
                >
                  <Icon size={24} className="text-[#2E7DA8]" />
                </div>
                <h3 className="font-semibold text-[#2C2218] mb-2">{p.title}</h3>
                <p className="text-sm text-[#6B5E50] leading-relaxed">{p.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
