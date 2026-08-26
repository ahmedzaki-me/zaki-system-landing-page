import { Badge } from "@/core/components/ui/badge";

import { cn } from "@/core/lib/utils";

export function SectionShell({
  children,
  className,
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "section-shell mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={cn(centered && "mx-auto max-w-2xl text-center")}>
      {eyebrow && (
        <div className="flex justify-center items-center mb-15 select-none">
          <Badge
            variant="outline"
            className={cn(
              "group relative z-10 overflow-visible rounded-sm",
              "border-border bg-card px-5 py-8",
              "text-xs font-bold uppercase tracking-wide",
              "text-foreground text-2xl sm:text-3xl",

              // Left circle
              "before:absolute before:top-1/2 before:-left-5 before:z-[-1]",
              "before:size-3 before:-translate-y-1/2 before:rounded-sm",
              "before:bg-primary",
              "before:transition-all before:duration-200 before:ease-linear",

              // Right circle
              "after:absolute after:top-1/2 after:-right-5 after:z-[-1]",
              "after:size-3 after:-translate-y-1/2 after:rounded-sm",
              "after:bg-primary",
              "after:transition-all after:duration-200 after:ease-linear",

              // Expand — hover
              "hover:before:left-0 hover:before:h-full hover:before:w-[51%]",
              "hover:before:rounded-sm",
              "hover:before:rounded-tr-none hover:before:rounded-br-none",
              "hover:after:right-0 hover:after:h-full hover:after:w-[51%]",
              "hover:after:rounded-sm",
              "hover:after:rounded-tl-none hover:after:rounded-bl-none",

              // Expand — touch
              "active:before:left-0 active:before:h-full active:before:w-[51%]",
              "active:before:rounded-sm",
              "active:before:rounded-tr-none active:before:rounded-br-none",
              "active:after:right-0 active:after:h-full active:after:w-[51%]",
              "active:after:rounded-sm",
              "active:after:rounded-tl-none active:after:rounded-bl-none",

              // Hover animation
              "hover:before:duration-500 hover:after:duration-500",

              // Active animation
              "active:before:duration-500 active:after:duration-500",

              // Border + text
              "transition-all duration-200",
              "hover:delay-500 hover:duration-300",
              "active:delay-500 active:duration-0",
              "hover:border-background hover:text-white",
              "active:border-background active:text-white",
            )}
          >
            {eyebrow}
          </Badge>
        </div>
      )}

      {title && (
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export function PlaceholderVisual({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid min-h-44 place-items-center bg-gradient-to-b from-accent-soft to-muted-strong text-sm font-medium text-muted-foreground",
        className,
      )}
    >
      Placeholder visual
    </div>
  );
}

export const sectionClassName = "py-16 sm:py-20 md:py-24 max-sm:scroll-mt-8";
