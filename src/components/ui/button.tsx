import { cn } from "@/lib/utils";

/** Classes do botão — também usadas em <a> (ex.: CTA de WhatsApp). */
export function buttonVariants(variant: "primary" | "outline" = "primary") {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3",
    "text-sm font-medium transition-colors duration-200 cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
    variant === "primary" && "bg-accent text-accent-foreground hover:opacity-90",
    variant === "outline" && "border border-border text-foreground hover:bg-muted",
  );
}

export function Button({
  variant = "primary",
  className,
  ...props
}: React.ComponentProps<"button"> & { variant?: "primary" | "outline" }) {
  return (
    <button className={cn(buttonVariants(variant), className)} {...props} />
  );
}
