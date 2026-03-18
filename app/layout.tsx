import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crochê & Renda — Aprenda e Transforme em Lucro",
  description: "Aprenda crochê do zero e descubra como transformar essa habilidade em renda extra. Acesso imediato, valor acessível e bônus gratuitos.",
  keywords: ["crochê", "renda extra", "curso online", "artesanato", "trabalhar em casa"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=Playfair+Display:ital,wght@0,700;0,900;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
