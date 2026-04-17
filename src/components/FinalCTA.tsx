"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { useQualificationModal } from "./ModalProvider";

const benefits = [
  "Casa Amarela com 21 espaços de lazer exclusivos",
  "Vista permanente para a Baía Sul",
  "De 2 dorms a Duplex 3 suítes",
  "Coral Construtora — 40+ anos de solidez",
];

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, 0.2);
  const { open: openModal } = useQualificationModal();

  return (
    <section
      id="contato"
      ref={ref}
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: "#2C2218" }}
    >
      {/* Wave pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='%23FAF7F2' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-[700px] mx-auto px-6 text-center">
        <h2
          className="font-heading font-bold mb-4"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#FAF7F2",
            lineHeight: 1.2,
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.5s ease",
          }}
        >
          Seu lugar em Coqueiros está quase pronto
        </h2>

        <p
          className="text-lg mb-10"
          style={{
            color: "#E8E0D6",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.5s ease 0.1s",
          }}
        >
          Últimas unidades disponíveis. Entrega em Agosto de 2026.
        </p>

        <ul className="text-left max-w-md mx-auto mb-10 space-y-3">
          {benefits.map((b, i) => (
            <li
              key={i}
              className="flex items-start gap-3"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "scale(1)" : "scale(0.9)",
                transition: `all 0.3s ease ${0.15 * i + 0.2}s`,
              }}
            >
              <Check size={18} className="mt-0.5 shrink-0 text-[#D4A853]" />
              <span className="text-[#E8E0D6]">{b}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={openModal}
            aria-label="Falar com consultor"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#2E7DA8] text-white font-semibold text-lg rounded-full hover:bg-[#1E6A92] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            style={{
              boxShadow: "0 8px 24px rgba(46, 125, 168, 0.3)",
              animation: "pulse-glow 3s ease-in-out infinite",
            }}
          >
            Falar com consultor <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            onClick={openModal}
            aria-label="Agendar visita ao empreendimento"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] font-semibold rounded-full hover:bg-white/10 transition-all duration-200 cursor-pointer"
          >
            Agendar visita ao empreendimento
          </button>
        </div>
      </div>
    </section>
  );
}
