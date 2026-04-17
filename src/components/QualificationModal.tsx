"use client";

import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

const OBJETIVOS = ["Moradia", "Investimento", "Ainda estou avaliando"];
const FAIXAS = [
  "Até R$ 800 mil",
  "R$ 800 mil a R$ 1 milhão",
  "R$ 1 milhão a R$ 2 milhões",
  "Acima de R$ 2 milhões",
];
const PRAZOS = ["Até 3 meses", "De 3 a 6 meses", "Acima de 6 meses"];
const REGIOES = ["Grande Florianópolis", "Outro estado", "Exterior"];

function maskWhatsApp(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function QualificationModal({ isOpen, onClose }: Props) {
  const [nome, setNome] = useState("");
  const [whats, setWhats] = useState("");
  const [email, setEmail] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [faixa, setFaixa] = useState("");
  const [prazo, setPrazo] = useState("");
  const [regiao, setRegiao] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const pairs: Array<[string, string]> = [
      ["Nome", nome],
      ["WhatsApp", whats],
      ["E_Mail", email],
      ["objetivo", objetivo],
      ["faixa_investimento", faixa],
      ["prazo", prazo],
      ["regiao", regiao],
    ];

    if (typeof window !== "undefined") {
      for (const key of UTM_KEYS) {
        const v = sessionStorage.getItem(key);
        if (v) pairs.push([key, v]);
      }
    }

    const query = pairs
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&");

    window.location.href = `/obrigado?${query}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qualification-title"
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 overflow-y-auto"
      style={{ background: "rgba(20, 14, 8, 0.78)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl my-auto"
        style={{
          maxHeight: "calc(100vh - 3rem)",
          overflowY: "auto",
          animation: "fade-in-up 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar formulário"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-[#F2EDE6] hover:bg-[#E8E0D6] text-[#2C2218] transition-colors"
        >
          <X size={18} />
        </button>

        <div className="px-6 sm:px-8 pt-8 pb-6 border-b border-[#E8E0D6]">
          <span className="inline-block px-3 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-3">
            Últimas unidades
          </span>
          <h2
            id="qualification-title"
            className="font-heading font-semibold text-[#2C2218]"
            style={{ fontSize: "clamp(1.5rem, 3vw, 1.875rem)", lineHeight: 1.2 }}
          >
            Fale com um consultor do Mirante dos Corais
          </h2>
          <p className="mt-2 text-sm text-[#6B5E50]">
            Preencha os dados abaixo e receba todas as informações sobre plantas, valores e condições.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-6 sm:px-8 py-6 space-y-5">
          <Field label="Nome completo" htmlFor="qm-nome" required>
            <input
              id="qm-nome"
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className={inputClass}
              autoComplete="name"
            />
          </Field>

          <Field label="WhatsApp" htmlFor="qm-whats" required>
            <input
              id="qm-whats"
              type="tel"
              required
              inputMode="tel"
              placeholder="(48) 99999-9999"
              value={whats}
              onChange={(e) => setWhats(maskWhatsApp(e.target.value))}
              className={inputClass}
              autoComplete="tel-national"
            />
          </Field>

          <Field label="E-mail" htmlFor="qm-email" required>
            <input
              id="qm-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              autoComplete="email"
            />
          </Field>

          <RadioGroup
            name="objetivo"
            label="Qual é o seu objetivo com o imóvel?"
            options={OBJETIVOS}
            value={objetivo}
            onChange={setObjetivo}
            required
          />

          <RadioGroup
            name="faixa_investimento"
            label="Qual é a sua faixa de investimento?"
            options={FAIXAS}
            value={faixa}
            onChange={setFaixa}
            required
          />

          <RadioGroup
            name="prazo"
            label="Qual é o seu prazo para investir?"
            options={PRAZOS}
            value={prazo}
            onChange={setPrazo}
            required
          />

          <RadioGroup
            name="regiao"
            label="Qual é a sua região atual?"
            options={REGIOES}
            value={regiao}
            onChange={setRegiao}
            required
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 px-6 py-4 bg-[#2E7DA8] text-white font-semibold text-base rounded-full hover:bg-[#1E6A92] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            style={{ boxShadow: "0 8px 24px rgba(46, 125, 168, 0.3)" }}
          >
            {submitting ? "Enviando…" : "Quero receber informações"}
          </button>

          <p className="text-xs text-center text-[#786B5D]">
            Seus dados serão usados exclusivamente para contato pela Smolka Imóveis.
          </p>
        </form>
      </div>
    </div>
  );
}

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-[#D6CEC4] bg-white text-[#2C2218] placeholder-[#A89880] focus:outline-none focus:border-[#2E7DA8] focus:ring-2 focus:ring-[#2E7DA8]/20 transition";

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-[#2C2218] mb-1.5">
        {label}
        {required && <span className="text-[#2E7DA8]"> *</span>}
      </label>
      {children}
    </div>
  );
}

function RadioGroup({
  name,
  label,
  options,
  value,
  onChange,
  required,
}: {
  name: string;
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <fieldset>
      <legend className="block text-sm font-semibold text-[#2C2218] mb-2">
        {label}
        {required && <span className="text-[#2E7DA8]"> *</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <label
              key={opt}
              className={`cursor-pointer px-4 py-2.5 rounded-full text-sm font-medium border-2 transition-all select-none ${
                active
                  ? "bg-[#2E7DA8] border-[#2E7DA8] text-white"
                  : "bg-white border-[#D6CEC4] text-[#2C2218] hover:border-[#2E7DA8] hover:text-[#2E7DA8]"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt}
                required={required}
                checked={active}
                onChange={() => onChange(opt)}
                className="sr-only"
              />
              {opt}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
