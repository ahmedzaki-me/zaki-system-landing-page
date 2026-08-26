type Props = {
  locale: string;
};

const SITE_URL = "https://zakisystem.ahmedzaki.me";

const metadataByLocale = {
  ar: {
    name: "زكي سيستم",
    description:
      "زكي سيستم يجمع لك إدارة الموظفين والصلاحيات، والمنتجات والمخزون، والطلبات، والمبيعات والتحليلات، مع متجر إلكتروني متكامل وإشعارات فورية - كل ذلك في نظام واحد.",
    url: `${SITE_URL}/ar`,
    language: "ar-EG",
  },
  en: {
    name: "Zaki System",
    description:
      "Zaki System brings together employee roles and permissions, products and inventory, orders, sales analytics, and an integrated online store with instant notifications - all in one place.",
    url: `${SITE_URL}/en`,
    language: "en",
  },
} as const;

export function StructuredData({ locale }: Props) {
  const data = metadataByLocale[locale as keyof typeof metadataByLocale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Zaki System",
        alternateName: "زكي سيستم",
        url: SITE_URL,
        logo: `${SITE_URL}/Zaki-System-logo3.png`,
      },

      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "Zaki System",
        alternateName: "زكي سيستم",
        description: data.description,
        url: data.url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: data.language,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },

      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Zaki System",
        alternateName: "زكي سيستم",
        url: SITE_URL,
        inLanguage: data.language,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}
