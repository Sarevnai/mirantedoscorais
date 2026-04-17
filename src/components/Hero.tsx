"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import SmolkaLogo from "./SmolkaLogo";
import { useQualificationModal } from "./ModalProvider";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { open: openModal } = useQualificationModal();

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll("[data-animate]");
    els?.forEach((el) => {
      (el as HTMLElement).style.opacity = "1";
      (el as HTMLElement).style.transform = "translateY(0)";
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/Externo - Vista de Pássaro.jpg"
          alt="Vista aérea do Mirante dos Corais com a Baía Sul ao fundo"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          quality={60}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/2wBDACgcHiMeGSgjISMtKygwPGRBPDc3PHtYXUlkkYCZlo+AjIqgtObDoKrarYqMyP/L2u71////m8H////6/+b9//j/2wBDASstLTw1PHZBQXb4pYyl+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj/wAARCAAGAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAcEAACAgIDAAAAAAAAAAAAAAABAgADElEEETH/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABURAQEAAAAAAAAAAAAAAAAAAAAB/9oADAMBAAIRAxEAPwCHHsctgWJ73INU4YjM+7iJaP/Z"
          style={{ animation: "ken-burns 20s ease-in-out infinite alternate" }}
        />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(20, 14, 8, 0.78) 0%, rgba(20, 14, 8, 0.55) 45%, rgba(20, 14, 8, 0.7) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0) 70%)",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-[800px]">
        <div
          data-animate
          className="inline-flex items-center px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-8"
          style={{
            background: "#D4A853",
            color: "#2C2218",
            opacity: 0,
            transform: "translateY(-16px)",
            transition: "all 0.6s ease 0.3s",
          }}
        >
          Últimas unidades &middot; Entrega 2026
        </div>

        <h1
          data-animate
          className="font-heading font-bold leading-[1.1] tracking-tight mb-6"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
            textShadow:
              "0 2px 8px rgba(0, 0, 0, 0.55), 0 8px 32px rgba(0, 0, 0, 0.35)",
            opacity: 0,
            transform: "translateY(24px)",
            transition: "all 0.6s ease 0.5s",
          }}
        >
          Onde história, vista e sofisticação se encontram
        </h1>

        <p
          data-animate
          className="mx-auto mb-10 leading-relaxed"
          style={{
            fontSize: "1.25rem",
            color: "#F2EDE6",
            maxWidth: 640,
            lineHeight: 1.7,
            textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
            opacity: 0,
            transform: "translateY(24px)",
            transition: "all 0.6s ease 0.7s",
          }}
        >
          O único residencial de Coqueiros com uma casa histórica integrada a 21
          espaços de lazer e vista para a Baía Sul.
        </p>

        <button
          data-animate
          type="button"
          onClick={openModal}
          aria-label="Falar com consultor"
          className="inline-flex items-center gap-2 px-10 py-4 bg-[#2E7DA8] text-white font-semibold text-lg rounded-full hover:bg-[#1E6A92] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          style={{
            boxShadow: "0 8px 24px rgba(46, 125, 168, 0.3)",
            animation: "pulse-glow 3s ease-in-out infinite",
            willChange: "transform, opacity",
            opacity: 0,
            transform: "translateY(24px)",
            transition: "opacity 0.6s ease 0.9s, transform 0.6s ease 0.9s",
          }}
        >
          Falar com consultor <span aria-hidden="true">→</span>
        </button>

        <div
          data-animate
          className="mt-12 flex items-center justify-center gap-4"
          style={{
            opacity: 0,
            transform: "translateY(24px)",
            transition: "all 0.6s ease 1.1s",
          }}
        >
          <Image
            src="/logo/Logo_Mirante_dos_Corais.png"
            alt="Mirante dos Corais"
            width={80}
            height={28}
            className="brightness-0 invert opacity-70"
          />
          <span className="w-px h-6 bg-white/30" />
          <SmolkaLogo width={80} height={28} className="text-white opacity-70" />
        </div>
      </div>
    </section>
  );
}
