import Image from "next/image";
import { useExtracted, useLocale } from "next-intl";
import { Button } from "@/core/components/ui/button";
import { SectionShell } from "../../landing-primitives";
import { LanguageSwitcher } from "../../../shared/language-switcher";

import { MobileNav } from "./mobile-nav";
import { SectionLink } from "./SectionLink";

import Link from "next/link";

export function Navbar() {
  const t = useExtracted();
  const locale = useLocale();

  const linkClasses =
    "relative text-nowrap text-sm text-muted-foreground hover:text-foreground after:absolute after:-bottom-3 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full";

  return (
    <header className="bg-background/60 backdrop-blur-xl border-b border-border/40 fixed inset-x-0 z-50">
      <SectionShell className="flex h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}/#top`}
          className="flex items-center gap-2 text-base font-extrabold tracking-tight transition-colors duration-200 hover:text-primary text-nowrap"
        >
          <Image
            src="/Zaki-System-logo2.png"
            alt={t("Zaki System")}
            width={128}
            height={64}
            className="h-10 w-auto rounded-lg object-contain"
          />
          {/* {t("Zaki System")} */}
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label={t("Primary navigation")}
          className="hidden items-center gap-6 font-bold md:flex"
        >
          <SectionLink
            href={`/${locale}/#about`}
            targetId="about"
            className={linkClasses}
          >
            {t("About Us")}
          </SectionLink>

          <SectionLink
            href={`/${locale}/#pricing`}
            targetId="pricing"
            className={linkClasses}
          >
            {t("Pricing")}
          </SectionLink>

          <SectionLink
            href={`/${locale}/#demo-stores`}
            targetId="demo-stores"
            className={linkClasses}
          >
            {t("Demo Stores")}
          </SectionLink>

          <SectionLink
            href={`/${locale}/#tutorials`}
            targetId="tutorials"
            className={linkClasses}
          >
            {t("Tutorials")}
          </SectionLink>

          <SectionLink
            href={`/${locale}/#faq`}
            targetId="faq"
            className={linkClasses}
          >
            {t("FAQ")}
          </SectionLink>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          {/* Desktop CTA */}
          <Button asChild size="lg" className="hidden md:inline-flex">
            <SectionLink targetId="pricing" href={`/${locale}/#pricing`}>
              {t("Get Started")}
            </SectionLink>
          </Button>
          {/* Tablet + Mobile */}
          <MobileNav />
        </div>
      </SectionShell>
    </header>
  );
}
