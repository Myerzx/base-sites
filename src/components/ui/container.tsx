import { cn } from "@/lib/utils";

/** Limita a largura e centraliza o conteúdo. Reutilizável em qualquer seção. */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-6", className)} {...props} />
  );
}
