import { ArrowUpRight } from "lucide-react";
import { Button } from "@/core/components/ui/button";
import { SectionShell } from "../../landing-primitives";
import { useExtracted } from "next-intl";
import { useLocale } from "next-intl";

import CoverflowCarousel from "@/core/components/originkit/ui/coverflowcarousel-custom-style";
import { Spotlight } from "@/core/components/ui/spotlight-new";

import TextType from "../../../TextType";
const images = [
  {
    srcUrl: "/hero1.png",
    alt: "Hero image 1",
  },
  {
    srcUrl: "/hero2.png",
    alt: "Hero image 2",
  },
  {
    srcUrl: "/hero3.png",
    alt: "Hero image 3",
  },
  {
    srcUrl: "/hero4.png",
    alt: "Hero image 4",
  },
  {
    srcUrl: "/hero5.png",
    alt: "Hero image 4",
  },
];
const imagesAR = [
  {
    srcUrl: "/hero1-ar.png",
    alt: "Hero image 1",
  },
  {
    srcUrl: "/hero2-ar.png",
    alt: "Hero image 2",
  },
  {
    srcUrl: "/hero3-ar.png",
    alt: "Hero image 3",
  },
  {
    srcUrl: "/hero4-ar.png",
    alt: "Hero image 4",
  },
  {
    srcUrl: "/hero5-ar.png",
    alt: "Hero image 4",
  },
];
export function Hero() {
  const t = useExtracted();
  const locale = useLocale();

  return (
    // <BackgroundLines className="relative ">
    <section id="top" className=" relative overflow-hidden   ">
      <Spotlight
        width={260}
        height={700}
        smallWidth={120}
        translateY={-180}
        gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(186, 55%, 45%, .12) 0, hsla(186, 55%, 45%, .04) 50%, hsla(186, 55%, 45%, 0) 80%)"
        gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(186, 55%, 45%, .08) 0, hsla(186, 55%, 45%, .03) 80%, transparent 100%)"
        gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(186, 55%, 45%, .06) 0, hsla(186, 55%, 45%, .03) 80%, transparent 100%)"
      />
      <div className="hairline-grid pointer-events-none absolute inset-0 bg-[linear-gradient(oklch(0.52_0.16_305_/_0.08)_1px,transparent_1px),linear-gradient(90deg,oklch(0.52_0.16_305_/_0.08)_1px,transparent_1px)] bg-size-[42px_42px] opacity-60" />
      <SectionShell className="relative pt-14 pb-12 sm:pt-20 sm:pb-16 md:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <div dir="ltr" className="rtl:hidden">
            <TextType
              as="h1"
              prefix={t("Zaki ")}
              text={[t("System"), t("Dashboard"), t("Stores")]}
              typingSpeed={120}
              deletingSpeed={45}
              pauseDuration={1800}
              initialDelay={400}
              loop
              className="mt-10 text-primary text-3xl font-bold leading-[1.15] tracking-tight text-balance sm:text-5xl md:text-6xl"
            />
          </div>
          <div dir="rtl" className="ltr:hidden">
            <TextType
              as="h1"
              text={[t("System Zaki"), t("Stores Zaki"), t("Dashboard Zaki")]}
              typingSpeed={80}
              deletingSpeed={45}
              pauseDuration={1800}
              initialDelay={400}
              loop
              showCursor
              className="mt-10 text-primary text-3xl font-bold leading-[1.15] tracking-tight text-balance sm:text-5xl md:text-6xl"
            />
          </div>
          <h2 className="mt-2 text-3xl font-extrabold leading-[1.15] tracking-tight text-balance sm:text-5xl md:text-6xl">
            {t("Manage your entire business from one place")}.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t(
              "Zaki System helps you organize employees, products, inventory, orders and sales, with an integrated online store - all from one place",
            )}
            .
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <a href="#pricing">
                {t("Get Started")} <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a href="#demo-stores">{t("Try Zaki System")}</a>
            </Button>
          </div>
        </div>
        <div className="my-10 h-110 max-sm:h-50">
          <CoverflowCarousel
            images={locale === "en" ? images : imagesAR}
            activeWidth={600}
            activeHeight={400}
            restWidth={180}
            restHeight={250}
            gap={25}
            radius={2}
            showArrows={false}
            arrowSize={32}
            arrowPosition={90}
            autoplay={true}
            autoplayDirection={locale === "en" ? "rightToLeft" : "leftToRight"}
            transition={{
              duration: 0.5,
              delay: 2,
            }}
          />
        </div>
      </SectionShell>
    </section>
    // </BackgroundLines>
  );
}
