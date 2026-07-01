import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

// Trocar as fontes conforme o design-system/MASTER.md do cliente.
// Os nomes das variáveis (--font-sans-src / --font-display-src) são fixos
// e ligados aos tokens --font-sans / --font-display do globals.css; só muda a fonte.
const body = Inter({ subsets: ["latin"], variable: "--font-sans-src" });
const display = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display-src",
});

export const metadata: Metadata = {
  title: site.business.name,
  description: site.business.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${body.variable} ${display.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
