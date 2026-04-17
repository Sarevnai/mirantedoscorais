"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Quais tipos de apartamento estão disponíveis?",
    a: "O Mirante dos Corais oferece apartamentos de 2 dormitórios (59 a 66m²), 3 dormitórios (91 a 92m²) e Duplex de 3 suítes (122 a 200m²). As últimas unidades estão em comercialização — entre em contato para saber a disponibilidade atualizada.",
  },
  {
    q: "O que é a Casa Amarela?",
    a: "A Casa Amarela é um casarão histórico que foi preservado e integrado ao empreendimento como área de lazer exclusiva dos moradores. São dois pavimentos com 21 espaços de convivência — incluindo Adega, Ateliê, Salão Gourmet, Salão de Festas, Espaço Beleza, Praça de Fogo e muito mais. É algo único em Florianópolis.",
  },
  {
    q: "Quando será a entrega do empreendimento?",
    a: "A previsão de entrega é Agosto de 2026. A obra está em fase final de execução, com mais de 85% das unidades já vendidas.",
  },
  {
    q: "Onde fica o Mirante dos Corais?",
    a: "No bairro Coqueiros, região continental de Florianópolis. É um dos bairros mais valorizados da cidade, a apenas 4km do centro, com vista para a Baía Sul e fácil acesso tanto ao continente quanto à ilha.",
  },
  {
    q: "Quem é a Coral Construtora?",
    a: "A Coral Construtora tem mais de 40 anos de atuação no mercado imobiliário de Florianópolis. É uma das construtoras mais tradicionais e confiáveis da região, com um histórico sólido de entregas de qualidade.",
  },
  {
    q: "Ainda há unidades disponíveis?",
    a: "Sim, mas são as últimas unidades. Mais de 85% do empreendimento já foi vendido. Entre em contato com nosso consultor para verificar a disponibilidade e valores atualizados.",
  },
  {
    q: "Como posso visitar o empreendimento?",
    a: "Você pode agendar uma visita falando diretamente com nosso consultor pelo WhatsApp ou telefone. É possível conhecer a obra em fase final, a Casa Amarela e apreciar a vista pessoalmente.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28" style={{ background: "#FAF7F2" }}>
      <div className="max-w-[800px] mx-auto px-6">
        <h2 className="text-center font-heading font-semibold text-[#2C2218] mb-12" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2 }}>
          Perguntas frequentes
        </h2>

        <div className="divide-y divide-[#E8E0D6]">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i}>
                <h3>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between py-5 text-left gap-4"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                  >
                    <span className={`font-semibold transition-colors ${isOpen ? "text-[#2E7DA8]" : "text-[#2C2218]"}`}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 transition-all duration-300 ${isOpen ? "rotate-180 text-[#2E7DA8]" : "text-[#786B5D]"}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: isOpen ? 300 : 0, opacity: isOpen ? 1 : 0 }}
                >
                  <p className="pb-5 text-[#6B5E50] leading-relaxed">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
