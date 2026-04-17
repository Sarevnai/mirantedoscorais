"use client";

import { useEffect, useRef, useState } from "react";

function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 1500;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span
      ref={ref}
      className="font-heading font-bold text-[#2E7DA8] leading-none tracking-tight"
      style={{ fontSize: "clamp(3.5rem, 7vw, 4rem)" }}
    >
      {count}{suffix}
    </span>
  );
}

const stats = [
  { value: 85, suffix: "%+", label: "Unidades vendidas" },
  { value: 21, suffix: "", label: "Espaços de lazer" },
  { value: 40, suffix: "+", label: "Anos da Coral Construtora" },
];

export default function SocialProof() {
  return (
    <section className="py-16 md:py-20" style={{ background: "#FAF7F2" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <p
          className="text-center font-heading font-bold text-[#2C2218] mb-12 mx-auto"
          style={{
            fontSize: "clamp(1.375rem, 2.6vw, 1.75rem)",
            lineHeight: 1.35,
            maxWidth: 720,
          }}
        >
          Mais de 85% das unidades vendidas. Um empreendimento que fala por si.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {stats.map((s, i) => (
            <div
              key={i}
              className="text-center p-8 bg-white rounded-2xl border border-[#E8E0D6]"
              style={{
                boxShadow: "0 4px 20px rgba(44, 34, 24, 0.06)",
                animation: `fade-in-up 0.5s ease ${0.15 * i}s both`,
              }}
            >
              <AnimatedCounter end={s.value} suffix={s.suffix} />
              <p className="mt-3 text-[#2C2218] text-base font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
