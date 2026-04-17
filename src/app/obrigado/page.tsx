import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import SmolkaLogo from "@/components/SmolkaLogo";

export const metadata: Metadata = {
  title: "Obrigado | Mirante dos Corais",
  description:
    "Recebemos o seu contato. Em breve um consultor da Smolka Imóveis entrará em contato com você.",
  robots: { index: false, follow: false },
};

export default function ObrigadoPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#FAF7F2" }}>
      <header
        className="w-full border-b border-[#E8E0D6] bg-white"
        style={{ height: 72 }}
      >
        <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 flex items-center">
          <Link href="/" className="flex items-center gap-3" aria-label="Voltar para a página inicial">
            <Image
              src="/logo/Logo_Mirante_dos_Corais.png"
              alt="Mirante dos Corais"
              width={110}
              height={38}
              priority
            />
            <span className="w-px h-6 bg-[#D6CEC4]" />
            <SmolkaLogo width={110} height={38} className="text-[#010001]" />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-[680px] text-center">
          <div
            className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-8"
            style={{ background: "rgba(91, 158, 60, 0.12)" }}
          >
            <CheckCircle2 size={44} className="text-[#5B9E3C]" strokeWidth={2} />
          </div>

          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#F5E6C8] text-[#7A5233] mb-5">
            Contato recebido
          </span>

          <h1
            className="font-heading font-bold text-[#2C2218] mb-5"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", lineHeight: 1.15 }}
          >
            Recebemos o seu contato!
          </h1>

          <p
            className="text-[#6B5E50] mx-auto mb-10"
            style={{ fontSize: "clamp(1rem, 1.6vw, 1.125rem)", lineHeight: 1.7, maxWidth: 560 }}
          >
            Em breve um consultor da Smolka Imóveis vai entrar em contato pelo
            WhatsApp com todas as informações sobre o Mirante dos Corais.
          </p>

          <div
            className="mx-auto inline-flex items-center gap-3 px-5 py-3 rounded-full border border-[#E8E0D6] bg-white mb-12"
            style={{ boxShadow: "0 4px 16px rgba(44, 34, 24, 0.05)" }}
          >
            <MessageCircle size={18} className="text-[#25D366]" />
            <span className="text-sm font-medium text-[#2C2218]">
              Fique atento ao seu WhatsApp nas próximas horas.
            </span>
          </div>

          <div
            className="mx-auto p-8 bg-white rounded-2xl border border-[#E8E0D6] flex flex-col sm:flex-row items-center justify-center gap-6"
            style={{ boxShadow: "0 4px 20px rgba(44, 34, 24, 0.06)" }}
          >
            <Image
              src="/logo/Logo_Mirante_dos_Corais.png"
              alt="Mirante dos Corais"
              width={140}
              height={48}
            />
            <span className="hidden sm:block w-px h-10 bg-[#D6CEC4]" />
            <span className="sm:hidden w-16 h-px bg-[#D6CEC4]" />
            <SmolkaLogo width={140} height={48} className="text-[#010001]" />
          </div>

          <div className="mt-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E7DA8] hover:text-[#1E6A92] transition-colors"
            >
              <span aria-hidden="true">←</span> Voltar para a página inicial
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-[#786B5D]">
        &copy; 2026 Coral Construtora. Todos os direitos reservados.
      </footer>
    </div>
  );
}
