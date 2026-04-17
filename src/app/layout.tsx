import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import ModalProvider from "@/components/ModalProvider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mirante dos Corais | Residencial de Alto Padrão em Coqueiros, Florianópolis",
  description:
    "O único residencial de Coqueiros com uma casa histórica integrada a 21 espaços de lazer e vista para a Baía Sul. Últimas unidades. Entrega 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#2C2218" }}>
        <ModalProvider>{children}</ModalProvider>
      </body>
    </html>
  );
}
