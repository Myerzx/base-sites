import { site } from "@/content/site";
import { Container } from "@/components/ui/container";

export function Footer() {
  const { business } = site;

  return (
    <footer className="border-t border-border bg-muted py-12">
      <Container className="flex flex-col gap-2 text-sm text-muted-foreground">
        <span className="font-display text-base font-semibold text-foreground">
          {business.name}
        </span>
        <span>{business.address}</span>
        <span>{business.hours}</span>
        <span className="mt-4 text-xs">
          © {new Date().getFullYear()} {business.name}
        </span>
      </Container>
    </footer>
  );
}
