import { ArrowRight } from "lucide-react";
import { useExtracted } from "next-intl";

import { Button } from "@/core/components/ui/button";
import { Card, CardContent } from "@/core/components/ui/card";

import { SectionShell, sectionClassName } from "../landing-primitives";

export function FinalCta() {
  const t = useExtracted();
  return (
    <section
      id="final-cta"
      className={`border-t border-border bg-muted/10 ${sectionClassName}`}
    >
      <SectionShell>
        <Card className="relative overflow-hidden rounded-2xl border-border bg-card px-6 py-12 text-center shadow-sm sm:px-10 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(oklch(0.52_0.16_305_/_0.08)_1px,transparent_1px),linear-gradient(90deg,oklch(0.52_0.16_305_/_0.08)_1px,transparent_1px)] bg-size-[56px_56px]"
            style={{
              maskImage: "linear-gradient(to bottom, black, transparent 70%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black, transparent 70%)",
            }}
          />

          <CardContent className="relative mx-auto max-w-2xl p-0">
            <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              {t("Ready to simplify your business?")}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("Manage everything from one simple, organized system.")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg">
                <a href="#pricing">
                  {t("Get Started")}
                  <ArrowRight data-icon="inline-end" />
                </a>
              </Button>

              <Button asChild variant="outline" size="lg">
                <a href="#demo-stores">{t("Try Zaki System")}</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </SectionShell>
    </section>
  );
}
