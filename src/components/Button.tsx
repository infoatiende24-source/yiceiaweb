import { cn } from "@/lib/utils";
export function Button({ children, className, href = "#contacto" }: { children: React.ReactNode; className?: string; href?: string }) {
  return <a href={href} className={cn("inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition hover:-translate-y-0.5", className)}>{children}</a>;
}
