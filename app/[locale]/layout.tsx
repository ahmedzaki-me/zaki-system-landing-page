import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/core/i18n/routing";
import { cn } from "@/core/lib/utils";
import "../globals.css";
import { Navbar, Footer } from "@/core/components/landing";
import { StructuredData } from "@/core/components/seo/structured-data";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  variable: "--font-cairo",
});

const SITE_URL = "https://zakisystem.ahmedzaki.me";

const metadataByLocale = {
  ar: {
    title: "Zaki System | إدارة الموظفين والمنتجات والطلبات ومتجرك الإلكتروني",
    description:
      "زكي سيستم يجمع لك إدارة الموظفين والصلاحيات، والمنتجات والمخزون، والطلبات، والمبيعات والتحليلات، مع متجر إلكتروني متكامل وإشعارات فورية - كل ذلك في نظام واحد.",
    ogTitle: "Zaki System | كل أدوات إدارة نشاطك التجاري في مكان واحد",
    ogDescription:
      "موظفين، منتجات، مخزون، طلبات، متجر إلكتروني وإشعارات فورية - في منصة واحدة.",
    ogImage: "/ar_og.png",
  },
  en: {
    title:
      "Zaki System | Manage Employees, Orders, Inventory & Your Online Store",
    description:
      "Zaki System brings together employee roles & permissions, products & inventory, orders, sales analytics, and an integrated online store with instant notifications - all in one place.",
    ogTitle: "Zaki System | Everything to Run Your Business, One Place",
    ogDescription:
      "Employees, products, inventory, orders, an online store and instant notifications - in one system.",
    ogImage: "/en_og.png",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const metadata = metadataByLocale[locale as keyof typeof metadataByLocale];

  const canonicalPath = `/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),

    title: metadata.title,
    description: metadata.description,

    alternates: {
      canonical: canonicalPath,
      languages: {
        ar: "/ar",
        en: "/en",
        "x-default": "/en",
      },
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "website",
      siteName: "Zaki System",
      title: metadata.ogTitle,
      description: metadata.ogDescription,
      url: canonicalPath,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [
        {
          url: metadata.ogImage,
          width: 1277,
          height: 864,
          alt: metadata.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: metadata.ogTitle,
      description: metadata.ogDescription,
      images: [metadata.ogImage],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      data-scroll-behavior="smooth"
      className={cn(
        "h-full scroll-smooth",
        "antialiased",
        cairo.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider locale={locale}>
          <StructuredData locale={locale} />
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
