import { useExtracted } from "next-intl";
import { Button } from "@/core/components/ui/button";

const WHATSAPP_NUMBER = "201286113602";

type SubscribePlanButtonProps = {
  planName: string;
  variant?: "default" | "outline";
};

export function SubscribePlanButton({
  planName,
  variant = "outline",
}: SubscribePlanButtonProps) {
  const t = useExtracted();

  const message = t(
    "Hi, I want to subscribe to the {planName} plan and get the free two weeks",
    {
      planName,
    },
  );
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <Button
      asChild
      className="w-full py-5 font-semibold text-[17px]"
      variant={variant}
    >
      <a href={href} target="_blank" rel="noopener noreferrer">
        {t("Get Started")}
      </a>
    </Button>
  );
}
