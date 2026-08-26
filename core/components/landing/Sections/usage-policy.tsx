import { ShieldCheck, X } from "lucide-react";
import { useExtracted, useLocale } from "next-intl";

import { Button } from "@/core/components/ui/button";
import { Card, CardContent } from "@/core/components/ui/card";
import { SectionShell, sectionClassName } from "../landing-primitives";
import Link from "next/link";

export function UsagePolicy() {
  const t = useExtracted();
  const local = useLocale();
  const notAllowedItems = [
    t("Alcohol and intoxicating substances"),
    t("Gambling and betting products"),
    t("Gambling games involving dice"),
    t("Cigarettes, tobacco, and nicotine products"),
    t("Images or depictions of women, regardless of dress or modesty"),
    t("Sexually explicit or inappropriate content"),
    t("Products, services, or content that violate Islamic Sharia principles"),
  ];
  return (
    <section id="usage-policy" className={`bg-muted ${sectionClassName}`}>
      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-12">
          <div>
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              {t("Trust & Safety")}
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              {t("Our Platform, Guided by Islamic Principles")}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t(
                "Zaki System follows Islamic Sharia principles in defining acceptable products, services, and storefront content on the platform. Every store is expected to offer lawful products and maintain content that respects these standards.",
              )}
            </p>

            <Button className="mt-8 py-5" variant="outline" asChild>
              <Link href={`/${local}/terms`}>
                <ShieldCheck data-icon="inline-start" />
                {t("Read the Full Terms of Use")}
              </Link>
            </Button>
          </div>

          <Card className="rounded-2xl border-border bg-card shadow-card shadow-[0_8px_24px_oklch(0.19_0.012_300_/_0.06)]">
            <CardContent className="p-6">
              <h3 className="text-base font-bold">
                {t("Not allowed on the platform")}
              </h3>

              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {notAllowedItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                      <X className="size-3 text-destructive" />
                    </span>

                    <span className="text-sm leading-relaxed text-foreground">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </SectionShell>
    </section>
  );
}
