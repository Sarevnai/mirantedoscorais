import Image from "next/image";
import SmolkaLogo from "./SmolkaLogo";

const navLinks = [
  { label: "O Empreendimento", href: "#empreendimento" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Plantas", href: "#plantas" },
  { label: "Lazer", href: "#lazer" },
  { label: "Contato", href: "#contato" },
];

export default function Footer() {
  return (
    <footer className="pt-16 pb-8" style={{ background: "#2C2218" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo/Logo_Mirante_dos_Corais.png"
                alt="Mirante dos Corais"
                width={120}
                height={42}
                className="brightness-0 invert"
              />
              <span className="w-px h-8 bg-white/20" />
              <SmolkaLogo width={120} height={42} className="text-white" />
            </div>
            <p className="text-sm text-[#C8BAA9] leading-relaxed">
              Residencial de alto padrão em Coqueiros, Florianópolis
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[#FAF7F2] mb-4">Contato</h4>
            <div className="space-y-2 text-sm text-[#C8BAA9]">
              <p>Coqueiros, Florianópolis — SC</p>
              <p>WhatsApp: (48) 99999-0000</p>
              <p>contato@mirantedoscorais.com.br</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-[#FAF7F2] mb-4">Navegação</h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-[#C8BAA9] hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#A89880]">
          <p>&copy; 2026 Coral Construtora. Todos os direitos reservados.</p>
          <p>Imagens meramente ilustrativas. Sujeito a alteração sem aviso prévio.</p>
        </div>
      </div>
    </footer>
  );
}
