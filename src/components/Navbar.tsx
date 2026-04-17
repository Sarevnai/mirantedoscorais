"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import SmolkaLogo from "./SmolkaLogo";
import { useQualificationModal } from "./ModalProvider";

const links = [
  { label: "O Empreendimento", href: "#empreendimento" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Plantas", href: "#plantas" },
  { label: "Lazer", href: "#lazer" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { open: openModal } = useQualificationModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E8E0D6] shadow-sm"
          : "bg-transparent"
      }`}
      style={{ height: 72 }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/logo/Logo_Mirante_dos_Corais.png"
            alt="Mirante dos Corais"
            width={100}
            height={34}
            className={scrolled ? "" : "brightness-0 invert"}
            priority
          />
          <span
            className={`w-px h-6 ${scrolled ? "bg-[#D6CEC4]" : "bg-white/30"}`}
          />
          <SmolkaLogo
            width={100}
            height={34}
            className={scrolled ? "text-[#010001]" : "text-white"}
          />
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-200 hover:text-[#2E7DA8] ${
                scrolled ? "text-[#2C2218]" : "text-white/90 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={openModal}
          aria-label="Falar com consultor"
          className="hidden lg:inline-flex items-center px-5 py-2.5 bg-[#2E7DA8] text-white text-sm font-semibold rounded-full hover:bg-[#1E6A92] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
        >
          Falar com consultor
        </button>

        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled ? "text-[#2C2218]" : "text-white"
          }`}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-[#E8E0D6] shadow-lg">
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[#2C2218] font-medium py-2 hover:text-[#2E7DA8] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openModal();
              }}
              className="mt-2 text-center px-5 py-3 bg-[#2E7DA8] text-white font-semibold rounded-full hover:bg-[#1E6A92] transition-all cursor-pointer"
            >
              Falar com consultor
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
