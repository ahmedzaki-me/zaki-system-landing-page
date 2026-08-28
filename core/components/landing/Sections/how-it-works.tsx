import { Card, CardContent } from "@/core/components/ui/card";
import {
  SectionHeader,
  SectionShell,
  sectionClassName,
} from "../landing-primitives";
import { useExtracted } from "next-intl";

export function HowItWorks() {
  const t = useExtracted();

  const steps = [
    {
      title: t("Choose your plan"),
      description: t("Pick the plan that fits your team and business size."),
    },
    {
      title: t("Activate your account on WhatsApp"),
      description: t(
        "Message our support team and get your account activated in minutes.",
      ),
    },
    {
      title: t("Add your business details"),
      description: t("Set up your new account with your business information."),
    },
    {
      title: t("Manage your business with ease"),
      description: t("Run your business and store from one simple dashboard."),
    },
  ];

  return (
    <section id="how-it-works" className={`bg-muted   ${sectionClassName}`}>
      <SectionShell>
        <p className="text-sm font-semibold tracking-wide text-primary uppercase sm:-translate-y-2">
          {t("How it works")}
        </p>
        <SectionHeader
          // eyebrow={t("How it works")}
          title={t("From sign up to daily operations.")}
        />
        <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-9 hidden h-px bg-border lg:block"
          />
          {steps.map((step, index) => (
            <Card
              key={step.title}
              className="
    group relative rounded-2xl border-none bg-card
    shadow-[0_8px_24px_oklch(0.19_0.012_300_/_0.06)]
    transition-all duration-200
    hover:-translate-y-0.5
    hover:shadow-[0_10px_28px_oklch(0.19_0.012_300_/_0.08)]
  "
            >
              <CardContent className="p-5">
                <span
                  className="
        relative z-10 inline-grid size-9 place-items-center rounded-lg
        bg-accent text-sm font-bold text-accent-foreground
        transition-colors duration-200
        group-hover:bg-primary/90 group-hover:text-background/90
      "
                >
                  {index + 1}
                </span>

                <h3 className="mt-4 font-semibold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
