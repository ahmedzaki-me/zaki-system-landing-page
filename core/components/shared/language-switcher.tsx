"use client";

import { Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/core/i18n/navigation";
import { Button } from "@/core/components/ui/button";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const nextLocale = locale === "ar" ? "en" : "ar";
  const label = locale === "ar" ? "English" : "العربية";
  const shortLabel = locale === "ar" ? "EN" : "ع";

  function handleClick() {
    router.replace(pathname, { locale: nextLocale, scroll: false });
  }

  return (
    <Button
      variant="outline"
      size="lg"
      className="gap-1 px-3 bg-transparent backdrop-blur-xl border-border/40 "
      onClick={handleClick}
    >
      <Languages className="size-4" />
      <span className="sm:hidden font-bold">{shortLabel}</span>
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}
