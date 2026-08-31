"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/core/components/ui/button";
import { useExtracted, useLocale } from "next-intl";
import { SectionLink } from "./SectionLink";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const t = useExtracted();
  const locale = useLocale();

  const closeMenu = () => {
    setOpen(false);
  };

  const linkClasses =
    "rounded-md px-3 py-3 text-sm font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground text-nowrap";

  return (
    <>
      <div className="md:hidden">
        <Button
          variant="ghost"
          size="icon"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open &&
        createPortal(
          <>
            {/* Overlay */}
            <div
              className="fixed inset-x-0 top-16 bottom-0 z-[55] bg-black/40"
              onClick={closeMenu}
            />

            {/* Menu */}
            <div className="fixed inset-x-0 top-16 z-[60] border-t bg-background/95">
              <nav
                aria-label={t("Mobile navigation")}
                className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4"
              >
                <SectionLink
                  href={`/${locale}/#about`}
                  targetId="about"
                  className={linkClasses}
                  onClick={closeMenu}
                >
                  {t("About Us")}
                </SectionLink>

                <SectionLink
                  href={`/${locale}/#pricing`}
                  targetId="pricing"
                  className={linkClasses}
                  onClick={closeMenu}
                >
                  {t("Pricing")}
                </SectionLink>

                <SectionLink
                  href={`/${locale}/#demo-stores`}
                  targetId="demo-stores"
                  className={linkClasses}
                  onClick={closeMenu}
                >
                  {t("Demo Stores")}
                </SectionLink>

                <SectionLink
                  href={`/${locale}/#tutorials`}
                  targetId="tutorials"
                  className={linkClasses}
                  onClick={closeMenu}
                >
                  {t("Tutorials")}
                </SectionLink>

                <SectionLink
                  href={`/${locale}/#faq`}
                  targetId="faq"
                  className={linkClasses}
                  onClick={closeMenu}
                >
                  {t("FAQ")}
                </SectionLink>

                <div className="mt-3 border-t pt-3">
                  <Button asChild size="lg" className="w-full">
                    <SectionLink
                      href={`/${locale}/#pricing`}
                      targetId="pricing"
                      onClick={closeMenu}
                      className="w-full"
                    >
                      {t("Get Started")}
                    </SectionLink>
                  </Button>
                </div>
              </nav>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
