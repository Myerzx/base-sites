import { site } from "@/content/site";
import { Container } from "@/components/ui/container";

export function Header() {
  const { business } = site;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <span className="font-display text-lg font-bold text-foreground">
          {business.name}
        </span>
        <a
          href={`tel:${business.phone}`}
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {business.phone}
        </a>
      </Container>
    </header>
  );
}
