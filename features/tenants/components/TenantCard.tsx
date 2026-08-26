import Image from "next/image";
import { SquareArrowOutUpRight } from "lucide-react";
import { Button } from "@/core/components/ui/button";
import { Card, CardContent, CardFooter } from "@/core/components/ui/card";
import { PlaceholderVisual } from "@/core/components/landing/landing-primitives";
import type { Tenant } from "../types";
import { useExtracted } from "next-intl";

function formatTemplateLabel(templateKey: string) {
  return templateKey
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function TenantCard({ tenants }: { tenants: Tenant[] }) {
  const t = useExtracted();

  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tenants.map((store) => {
        const isRtl = store.locale === "ar";

        return (
          <Card
            key={store.id}
            className="shadow-card flex h-full flex-col overflow-hidden rounded-xl border-border bg-card shadow-[0_8px_24px_oklch(0.19_0.012_300_/_0.06)]"
          >
            <CardContent className="p-0">
              {store.favicon_url ? (
                <div className="relative aspect-[6/4] w-full overflow-hidden rounded-t-xl bg-muted">
                  <Image
                    src={store.favicon_url}
                    alt={store.tenant_name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
              ) : (
                <PlaceholderVisual />
              )}
            </CardContent>
            <CardFooter
              dir={isRtl ? "rtl" : "ltr"}
              className="flex flex-1 flex-col p-5 "
            >
              <div className="w-full">
                <div className="flex items-center justify-between gap-3 w-full text-nowrap">
                  <h3 className="font-bold text-primary">
                    {store.tenant_name}
                  </h3>

                  <span className="shrink-0 rounded-full border border-primary/20 bg-muted px-3 py-1 text-xs font-medium text-muted-foreground [unicode-bidi:plaintext]">
                    {t("Template")}: {formatTemplateLabel(store.template_key)}
                  </span>
                </div>

                <p className="py-2 text-sm text-muted-foreground">
                  {store.description}
                </p>
              </div>
              <Button
                variant="outline"
                className="mt-auto w-full hover:bg-primary hover:text-background duration-500 transition-all"
                asChild
                dir="ltr"
              >
                <a
                  href={`https://${store.store_url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${store.tenant_name} link`}
                  title={`${store.tenant_name} link`}
                >
                  {t("Visit Store")}{" "}
                  <SquareArrowOutUpRight data-icon="inline-end" />
                </a>
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
