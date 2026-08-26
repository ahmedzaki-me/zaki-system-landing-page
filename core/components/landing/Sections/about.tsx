import {
  Activity,
  Bell,
  ShieldCheck,
  ClipboardList,
  Package,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/core/components/ui/card";
import { SectionShell, sectionClassName } from "../landing-primitives";
import { useExtracted } from "next-intl";

export function About() {
  const t = useExtracted();

  const features = [
    {
      icon: Users,
      title: t("Employee Management"),
      description: t(
        "Manage your team and give every employee their own account.",
      ),
    },
    {
      icon: ShieldCheck,
      title: t("Roles & Permissions"),
      description: t(
        "Give every employee the right level of access for their role.",
      ),
    },
    {
      icon: Package,
      title: t("Products & Inventory"),
      description: t(
        "Manage your products, categories and stock levels in one place.",
      ),
    },
    {
      icon: ClipboardList,
      title: t("Order Management"),
      description: t(
        "Receive orders, organize them and follow their status easily.",
      ),
    },
    {
      icon: ShoppingBag,
      title: t("Online Store"),
      description: t(
        "Show your products and receive online orders through your store.",
      ),
    },
    {
      icon: TrendingUp,
      title: t("Sales & Analytics"),
      description: t("See revenue, growth and who is selling the most."),
    },
    {
      icon: Bell,
      title: t("Notifications"),
      description: t(
        "Get instant notifications about new orders and daily activity.",
      ),
    },
    {
      icon: Activity,
      title: t("Activity Logs"),
      description: t(
        "Keep a clear history of important actions across your business.",
      ),
    },
  ];

  return (
    <section
      id="about"
      className={`border-t border-border bg-muted py-16 sm:py-20 md:py-24  ${sectionClassName}`}
    >
      <SectionShell>
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-lg font-bold text-primary">
            {t("WHAT IS ZAKI SYSTEM?")}
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            {t("Everything you need to run your business, in one system.")}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t(
              "Zaki System connects the parts of your business that usually live in separate notebooks, spreadsheets and chats. Your team, your catalog, your stock, your orders and your sales all share one source of truth - and your online store plugs into the same system.",
            )}
          </p>
        </div>

        {/* Features */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="group rounded-xl border-border bg-card shadow-[0_8px_24px_oklch(0.19_0.012_300_/_0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_14px_32px_oklch(0.19_0.012_300_/_0.10)]"
              >
                <CardContent className="px-5 ">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </div>

                  <div className="mt-4">
                    <h3 className="font-semibold tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </SectionShell>
    </section>
  );
}
