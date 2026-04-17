"use client";

import { useState } from "react";
import Image from "next/image";
import { useQualificationModal } from "./ModalProvider";

const plans = [
  {
    id: "2dorms",
    label: "2 Dormitórios",
    area: "59 a 66m²",
    description: "Ideal para casais e famílias pequenas. Layout otimizado com varanda.",
    price: "A partir de R$ XXXX",
    images: ["/plants/Planta apto 2 quartos - Final 02.webp"],
  },
  {
    id: "3dorms",
    label: "3 Dormitórios",
    area: "91 a 92m²",
    description: "Espaço generoso para a família. Suíte master, varanda ampla.",
    price: "A partir de R$ XXXX",
    images: ["/plants/Planta apto 3 quartos - Final 01.webp"],
  },
  {
    id: "duplex",
    label: "Duplex 3 Suítes",
    area: "122 a 200m²",
    description: "O máximo em espaço e exclusividade. Dois pavimentos, terraço privativo.",
    price: "A partir de R$ XXXX",
    images: [
      "/plants/Planta Duplex - Final 01 (1º Pav.).webp",
      "/plants/Planta Duplex - Final 01 (2º Pav.).webp",
    ],
  },
];

export default function FloorPlans() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  const { open: openModal } = useQualificationModal();

  return (
    <section id="plantas" className="py-20 md:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-4">
            Plantas
          </span>
          <h2 className="font-heading font-semibold text-[#2C2218]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2 }}>
            Escolha o tamanho ideal para sua família
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {plans.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === i
                  ? "bg-[#2E7DA8] text-white shadow-md"
                  : "bg-transparent text-[#2E7DA8] border-2 border-[#2E7DA8] hover:bg-[#E8F4F8]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-3 flex flex-col gap-4">
            {plan.images.map((img, i) => (
              <div key={`${plan.id}-${i}`} className="relative w-full bg-[#FAF7F2] rounded-2xl overflow-hidden p-4">
                <Image
                  src={img}
                  alt={`${plan.label} ${plan.images.length > 1 ? `- ${i + 1}º Pavimento` : ""}`}
                  width={800}
                  height={600}
                  className="w-full h-auto object-contain transition-opacity duration-300"
                />
                {plan.images.length > 1 && (
                  <span className="absolute top-6 left-6 px-3 py-1 text-xs font-semibold rounded-full bg-[#2E7DA8] text-white">
                    {i + 1}º Pavimento
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="md:col-span-2">
            <div className="sticky top-24 p-8 bg-[#FAF7F2] rounded-2xl">
              <h3 className="font-heading font-semibold text-2xl text-[#2C2218] mb-2">
                {plan.label}
              </h3>
              <p className="text-[#7A5530] font-semibold text-lg mb-4">{plan.area}</p>
              <p className="text-[#6B5E50] leading-relaxed mb-6">{plan.description}</p>
              <div className="border-t border-[#E8E0D6] pt-4 mb-6">
                <p className="text-sm text-[#786B5D] mb-1">Valor</p>
                <p
                  className="font-heading font-bold text-[#2E7DA8] leading-tight"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.25rem)" }}
                >
                  {plan.price}
                </p>
              </div>
              <button
                type="button"
                onClick={openModal}
                className="block w-full text-center px-6 py-3 bg-[#2E7DA8] text-white font-semibold rounded-full hover:bg-[#1E6A92] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                Saber mais sobre esta planta
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
