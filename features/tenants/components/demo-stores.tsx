import { useExtracted } from "next-intl";
import {
  SectionHeader,
  SectionShell,
  sectionClassName,
} from "@/core/components/landing/landing-primitives";
import { getTenants } from "../queries/getTenants";
import TenantCard from "./TenantCard";

export async function DemoStores() {
  const tenants = await getTenants();
  const demoTenants = tenants.filter((store) => store.is_demo);

  return <DemoStoresContent tenants={demoTenants} />;
}

function DemoStoresContent({
  tenants,
}: {
  tenants: Awaited<ReturnType<typeof getTenants>>;
}) {
  const t = useExtracted();

  return (
    <section id="demo-stores" className={`bg-background  ${sectionClassName}`}>
      <SectionShell>
        <SectionHeader
          eyebrow={t("Demo stores")}
          title={t("Try the Demo Stores")}
          description={t(
            "The online store is one integrated part of Zaki System. Browse a live demo to see how your storefront can look.",
          )}
        />
        <TenantCard tenants={tenants} />
      </SectionShell>
    </section>
  );
}
