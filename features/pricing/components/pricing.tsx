import { Check, Minus } from "lucide-react";
import { Badge } from "@/core/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/core/components/ui/card";
import {
  SectionHeader,
  SectionShell,
  sectionClassName,
} from "@/core/components/landing/landing-primitives";
import { BackgroundLines } from "@/core/components/ui/background-lines";

import { useExtracted } from "next-intl";

import { getPlans } from "../queries/getPlans";
import { SubscribePlanButton } from "./subscribe-plan-button";
import type { Plan } from "../types";

type FeatureRow = {
  label: string;
  included: boolean;
};

function formatNumber(value: number) {
  return value.toLocaleString("en-US");
}

export async function Pricing() {
  const plans = await getPlans();

  return <PricingContent plans={plans} />;
}

export function PricingContent({ plans }: { plans: Plan[] }) {
  const t = useExtracted();

  return (
    <BackgroundLines className="relative">
      <section id="pricing" className={`  ${sectionClassName}`}>
        <SectionShell>
          <SectionHeader
            centered
            eyebrow={t("Pricing")}
            title={t("Simple plans, clear limits.")}
            description={t("All prices in EGP per month.")}
          />

          <div className="mt-10 flex flex-wrap justify-center gap-5 lg:mt-20">
            {plans.map((plan) => {
              const isPro = plan.name === "pro";
              const isBusiness = plan.name === "business";

              const rows: FeatureRow[] = [
                {
                  label: t("{count} employees", {
                    count: formatNumber(plan.features.max_employees),
                  }),
                  included: true,
                },
                {
                  label: t("{count} orders", {
                    count: formatNumber(plan.features.max_orders),
                  }),
                  included: true,
                },
                {
                  label: t("{count} images per product", {
                    count: formatNumber(plan.features.max_images_per_item),
                  }),
                  included: true,
                },
                {
                  label: t("Online store"),
                  included: plan.features.online_store,
                },
                {
                  label: t("Online orders"),
                  included: plan.features.online_orders,
                },
                {
                  label: t("Push Notifications"),
                  included: plan.features.push_notifications,
                },
                {
                  label: t("Telegram Notifications"),
                  included: plan.features.telegram_bot,
                },

                {
                  label: t("Activity logs"),
                  included: plan.features.logs,
                },
              ];

              return (
                <Card
                  key={plan.id}
                  className={`flex w-full max-w-75 max-sm:max-w-80 flex-col rounded-2xl border bg-card p-6 ${
                    isPro
                      ? "border-primary shadow-[0_18px_50px_oklch(0.19_0.012_300_/_0.12)] lg:-translate-y-8 z-40"
                      : "border-border shadow-[0_8px_24px_oklch(0.19_0.012_300_/_0.06)]"
                  }`}
                >
                  <CardHeader className="p-0">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold capitalize">
                        {plan.name}
                      </CardTitle>

                      {isPro && (
                        <Badge className="rounded-full bg-primary px-3 py-3 text-xs font-medium text-primary-foreground">
                          {t("Recommended")}
                        </Badge>
                      )}
                    </div>

                    <p className="mt-3 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold tracking-tight">
                        {formatNumber(plan.price)}
                      </span>

                      <span className="text-sm font-semibold text-foreground/80">
                        {t("EGP")}
                      </span>

                      <span className="text-sm text-muted-foreground">
                        / {t("month")}
                      </span>
                    </p>
                    <span className="text-primary">
                      {t("2 weeks free trial")}
                    </span>
                  </CardHeader>

                  <CardContent className="flex-1 p-0 pt-3">
                    <ul className="space-y-3">
                      {rows.map((row) => (
                        <li
                          key={row.label}
                          className="flex items-center gap-2 text-sm"
                        >
                          <span
                            className={`flex size-4 shrink-0 items-center justify-center rounded-full ${
                              row.included ? "bg-primary/10" : "bg-muted"
                            }`}
                          >
                            {row.included ? (
                              <Check className="size-3 text-primary" />
                            ) : (
                              <Minus className="size-3 text-muted-foreground" />
                            )}
                          </span>

                          <span
                            className={
                              row.included
                                ? ""
                                : "text-muted-foreground line-through"
                            }
                          >
                            {row.label}
                          </span>
                        </li>
                      ))}
                      {isBusiness && (
                        <li className="flex items-center gap-2 text-sm ">
                          <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <Check className="size-3 text-primary" />
                          </span>

                          <span>{t("Support priority")}</span>
                        </li>
                      )}
                    </ul>
                  </CardContent>

                  <div>
                    <SubscribePlanButton
                      planName={plan.name}
                      variant={isPro ? "default" : "outline"}
                    />
                  </div>
                </Card>
              );
            })}
          </div>
        </SectionShell>
      </section>
    </BackgroundLines>
  );
}
