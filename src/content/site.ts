// src/content/site.ts
// ÚNICA fonte de verdade do conteúdo do cliente.
// Cliente novo? Copie este arquivo, troque os valores, mais nada.
// Os componentes leem daqui — não escreva texto do cliente direto no JSX.

export interface SiteContent {
  business: {
    name: string;
    tagline: string;
    phone: string;
    whatsapp: string; // só números, padrão internacional: 5544999999999
    address: string;
    mapsUrl: string;
    hours: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    ctaLabel: string;
  };
  services: { title: string; description: string }[];
  testimonials: { name: string; quote: string }[];
}

export const site: SiteContent = {
  business: {
    name: "Nome do Cliente",
    tagline: "// TODO: slogan do cliente",
    phone: "(44) 0000-0000",
    whatsapp: "5544000000000",
    address: "// TODO: endereço completo",
    mapsUrl: "// TODO: link do Google Maps",
    hours: "Seg–Sáb, 11h–23h",
  },
  hero: {
    headline: "// TODO: título principal",
    subheadline: "// TODO: subtítulo",
    ctaLabel: "Pedir pelo WhatsApp",
  },
  services: [
    // { title: "...", description: "..." },
  ],
  testimonials: [
    // { name: "...", quote: "..." },
  ],
};
