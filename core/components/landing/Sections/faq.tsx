import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/core/components/ui/accordion";
import {
  SectionHeader,
  SectionShell,
  sectionClassName,
} from "../landing-primitives";
import { useExtracted } from "next-intl";

export function Faq() {
  const t = useExtracted();

  const items = [
    {
      question: t("Can I create an online store for my business?"),
      answer: t(
        "Yes. Depending on your plan, you can create an online store for your business and receive customer orders directly through it. Your online store can be customized using the available templates and themes.",
      ),
    },
    {
      question: t("Can I choose how my online store looks?"),
      answer: t(
        "Yes. You can choose from the available templates and themes and customize your store's appearance to match your business.",
      ),
    },
    {
      question: t("Can I request a custom template for my business?"),
      answer: t(
        "Yes. If the available templates do not meet your needs, you can contact us to discuss creating a custom template designed specifically for your business. Custom template development is available at an additional cost based on your requirements and the agreed scope.",
      ),
    },
    {
      question: t("Can I manage my employees and their permissions?"),
      answer: t(
        "Yes. You can give each employee their own account and assign them one of the predefined roles and permissions available in Zaki System based on their responsibilities.",
      ),
    },
    {
      question: t("Can I receive notifications about new orders?"),
      answer: t(
        "Yes. Zaki System supports Push Notifications, allowing you to receive important alerts such as new order notifications directly on your device. You can also connect Telegram to receive order notifications there.",
      ),
    },
    {
      question: t("Do I get a free domain for my online store?"),
      answer: t(
        "Yes. Your online store comes with a free Zaki System domain, so you can launch your store without purchasing a domain. If you prefer to use your own custom domain, we can help you set it up for your store.",
      ),
    },
    {
      question: t("Can you provide a custom domain for me?"),
      answer: t(
        "Yes. If you want a custom domain for your store but do not already have one, we can help you get and set up a suitable domain. The cost depends on the domain you choose.",
      ),
    },
    {
      question: t("Can I request features or customizations for my business?"),
      answer: t(
        "Yes. If you need a feature or customization that is not currently available, you can contact us to discuss your requirements. We can evaluate the request and provide you with the details and cost based on the scope of the work.",
      ),
    },
    {
      question: t(
        "Are there any additional fees besides the subscription cost?",
      ),
      answer: t(
        "No. There are no additional fees for using Zaki System beyond your subscription cost. Additional charges may apply only for optional services, such as purchasing a custom domain, which is priced according to the domain's actual cost on domain registration platforms. Additional fees may also apply if you request a custom-designed template or personalized features and customizations. The cost will be determined based on the scope and level of customization required.",
      ),
    },
    {
      question: t("Can I try Zaki System before paying?"),
      answer: t(
        "Absolutely. You can use Zaki System completely free for 14 days with no payment required. You can explore the platform, add your products, manage orders, and try the available features before choosing a plan.",
      ),
    },
    {
      question: t("Can I upgrade my plan later?"),
      answer: t(
        "Yes. You can upgrade your plan whenever your business needs higher limits or additional features. You do not need to create a new account or store.",
      ),
    },
    {
      question: t("Can I cancel my subscription at any time?"),
      answer: t(
        "Yes. You can cancel your subscription at any time. Canceling your subscription does not immediately delete your store or business data. Your data will remain stored for up to 2 months, giving you time to renew your subscription or request a backup before the retention period ends.",
      ),
    },
    {
      question: t("What happens when my subscription expires?"),
      answer: t(
        "When your subscription expires, your account enters a 48-hour grace period. During this period, you can renew your subscription and continue using the service normally. If you do not renew within 48 hours, your account will be temporarily suspended.",
      ),
    },
    {
      question: t("What happens to my data if my account is suspended?"),
      answer: t(
        "If your account is suspended, your store and business data will remain stored for up to 2 months after suspension. During this period, you can renew your subscription to restore your account or contact us to request a backup of your data. After 2 months, your data will be permanently deleted.",
      ),
    },
    {
      question: t("Does Zaki System provide automatic data backups?"),
      answer: t(
        "Not at the moment. Zaki System does not currently provide automatic backups. However, you can contact our support team at any time to request a backup of your store and business data.",
      ),
    },
    {
      question: t(
        "Can I export or transfer my store and business data from Zaki System?",
      ),
      answer: t(
        "Yes. You can request to export or transfer your store and business data from Zaki System at any time. Our support team can help you obtain your available data in a suitable format based on your request.",
      ),
    },
    {
      question: t("Is my store data safe?"),
      answer: t(
        "Yes. Zaki System uses security measures and access controls designed to protect your store and business data and ensure that only authorized users can access it.",
      ),
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className={`  ${sectionClassName}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SectionShell>
        <SectionHeader
          centered
          eyebrow={t("FAQ")}
          title={t("Questions, answered")}
        />

        <Accordion
          type="single"
          collapsible
          className="mx-auto mt-10 max-w-3xl space-y-3"
          defaultValue="faq-0"
        >
          {items.map((item, index) => (
            <AccordionItem
              key={index}
              value={`faq-${index}`}
              className="shadow-card  bg-card shadow-[0_8px_24px_oklch(0.19_0.012_300_/_0.06)]"
            >
              <AccordionTrigger className="flex w-full items-center justify-between gap-4 p-5 text-start text-sm font-semibold">
                {item.question}
              </AccordionTrigger>

              <AccordionContent className="px-5 text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SectionShell>
    </section>
  );
}
