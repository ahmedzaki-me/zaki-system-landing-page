import { ArrowLeft } from "lucide-react";
import { useExtracted, useLocale } from "next-intl";
import Link from "next/link";

import { Card, CardContent } from "@/core/components/ui/card";
import {
  SectionShell,
  sectionClassName,
  SectionHeader,
} from "@/core/components/landing/landing-primitives";

type PolicySection = {
  title: string;
  description: string;
};

export default function TermsOfUsePage() {
  const t = useExtracted();
  const local = useLocale();

  const sections: PolicySection[] = [
    {
      title: t("1. A Platform That Respects Islamic Principles"),
      description: t(
        "Zaki System follows the principles and boundaries of Islam when determining the products, services, and content that are acceptable on the platform. We strive to keep stores using the system within a disciplined framework that respects these principles, and every store is expected to uphold them in its products, services, and content.",
      ),
    },
    {
      title: t("2. Acceptable Use"),
      description: t(
        "Zaki System is provided for managing lawful business operations. Accounts must provide accurate information and are responsible for all activity performed through their accounts, including activity performed by employees or other authorized users.",
      ),
    },
    {
      title: t("3. Prohibited Products and Content"),
      description: t(
        "The following products and content are not permitted on the platform: alcohol and intoxicating beverages, gambling, betting and related tools, games involving dice, cigarettes, tobacco and nicotine products, images of women regardless of dress or level of modesty, sexually explicit or inappropriate content, and any products, services, or content that conflict with the principles, boundaries, and values of Islam.",
      ),
    },
    {
      title: t("4. Store and Account Responsibility"),
      description: t(
        "Store owners are responsible for the activity of their stores and accounts, including actions performed by employees and other authorized users. Every store is expected to ensure that its products, services, and content comply with these Terms of Use.",
      ),
    },
    {
      title: t("5. Subscriptions and Plan Limits"),
      description: t(
        "Plans are billed monthly in EGP. Plan limits for employees, orders, images per item, and other features apply as described on the pricing section. When a subscription expires, the store enters a grace period of approximately 48 hours before the service is suspended. If the subscription is renewed during this period or after suspension, the service is restored and the store can continue using the platform as before.",
      ),
    },
    {
      title: t("6. Policy Enforcement"),
      description: t(
        "Zaki System may review stores and accounts to ensure compliance with these Terms of Use. If a store violates this policy, Zaki System may restrict or suspend the store or specific features. Where possible, the account owner will be notified and given an opportunity to correct the violation.",
      ),
    },
    {
      title: t("7. Changes to These Terms"),
      description: t(
        "Zaki System may update these Terms of Use from time to time to reflect changes to the platform or its usage policies. Continued use of the platform after changes take effect constitutes acceptance of the updated Terms.",
      ),
    },
    {
      title: t("8. Contact"),
      description: t(
        "If you have questions about these Terms of Use or believe your store has been restricted in error, please contact Zaki System through the available support channels.",
      ),
    },
  ];

  return (
    <section
      id="terms-of-use"
      className={`bg-background   ${sectionClassName}`}
    >
      <SectionShell>
        <div className="mx-auto max-w-3xl">
          <Link
            href={`/${local}/#usage-policy`}
            className="my-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft
              className="size-4 rtl:rotate-180"
              data-icon="inline-start"
            />
            {t("Back to home")}
          </Link>

          <SectionHeader
            title={t("Terms of Use")}
            description={t(
              "Usage policy for stores and accounts on Zaki System.",
            )}
          />

          <div className="mt-8 flex flex-col gap-4">
            {sections.map((section) => (
              <Card
                key={section.title}
                className="rounded-2xl border-border bg-card shadow-card shadow-[0_8px_24px_oklch(0.19_0.012_300_/_0.06)]"
              >
                <CardContent className="p-6">
                  <h2 className="text-base font-bold">{section.title}</h2>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {section.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>
    </section>
  );
}
