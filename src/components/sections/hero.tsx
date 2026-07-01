import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";

/*
  Modelo de seção. Repare no padrão:
  - lê o conteúdo SÓ do site.ts
  - usa SÓ tokens (bg-background, text-foreground, font-display...)
  - nenhum texto de cliente nem cor crua aqui dentro
  Copie esta estrutura pra criar Services, Testimonials, CTA, Contact.
*/
export function Hero() {
  const { hero, business } = site;
  const whatsappUrl = `https://wa.me/${business.whatsapp}`;

  return (
    <section className="bg-background py-24 sm:py-32">
      <Container className="max-w-3xl text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          {hero.headline}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          {hero.subheadline}
        </p>
        <div className="mt-10">
          <a href={whatsappUrl} className={buttonVariants("primary")}>
            {hero.ctaLabel}
          </a>
        </div>
      </Container>
    </section>
  );
}
