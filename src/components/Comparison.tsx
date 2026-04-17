"use client";

import { useRef } from "react";
import { X, Check } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const conventional = [
  "Áreas de lazer genéricas e limitadas",
  "Sem identidade própria — \"mais um prédio\"",
  "Lazer concentrado em salão de festas e piscina",
  "Poucas opções de planta",
  "Anos de espera até a entrega",
];

const mirante = [
  "21 espaços de lazer únicos — Adega, Praça de Fogo, Ateliê, Mirante...",
  "Casa Amarela: casarão histórico preservado e integrado ao lazer",
  "Vista permanente para a Baía Sul",
  "De 2 dorms a Duplex 3 suítes no mesmo empreendimento",
  "Entrega em Agosto de 2026 — obra em fase final",
];

export default function Comparison() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.2);

  return (
    <section id="empreendimento" className="py-20 md:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-4">
            Por que o Mirante dos Corais
          </span>
          <h2 className="font-heading font-semibold text-[#2C2218]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2 }}>
            Muito mais do que um lugar para morar
          </h2>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div
            className="p-8 rounded-2xl border border-[#E8E0D6] bg-[#F2EDE6] transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(-40px)",
            }}
          >
            <h3 className="font-semibold text-lg text-[#6B5E50] mb-6">Empreendimentos convencionais</h3>
            <ul className="space-y-4">
              {conventional.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-[#6B5E50]"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "scale(1)" : "scale(0.8)",
                    transition: `all 0.3s ease ${0.1 * i + 0.3}s`,
                  }}
                >
                  <X size={18} className="mt-0.5 shrink-0" style={{ color: "rgba(192, 57, 43, 0.6)" }} />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="p-8 rounded-2xl border-2 border-[#2E7DA8] bg-white transition-all duration-700"
            style={{
              boxShadow: "0 8px 32px rgba(46, 125, 168, 0.12)",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(40px)",
            }}
          >
            <h3 className="font-semibold text-lg text-[#2C2218] mb-6">Mirante dos Corais</h3>
            <ul className="space-y-4">
              {mirante.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "scale(1)" : "scale(0.8)",
                    transition: `all 0.3s ease ${0.1 * i + 0.3}s`,
                  }}
                >
                  <Check size={18} className="mt-0.5 shrink-0 text-[#5B9E3C]" />
                  <span className="text-sm text-[#2C2218]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
