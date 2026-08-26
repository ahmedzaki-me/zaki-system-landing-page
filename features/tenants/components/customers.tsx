import { useExtracted } from "next-intl";
import {
  SectionHeader,
  SectionShell,
  sectionClassName,
} from "@/core/components/landing/landing-primitives";

import { getTenants } from "../queries/getTenants";
import TenantCard from "./TenantCard";

export async function Customers() {
  const tenants = await getTenants();
  const demoTenants = tenants.filter((store) => !store.is_demo);
  return <CustomerStoresContent tenants={demoTenants} />;
}

function CustomerStoresContent({
  tenants,
}: {
  tenants: Awaited<ReturnType<typeof getTenants>>;
}) {
  const t = useExtracted();
  return (
    <section id="customers" className={`bg-muted    ${sectionClassName}`}>
      <SectionShell>
        <SectionHeader
          eyebrow={t("Customers")}
          title={t("Our Customers")}
          description={t(
            "Real businesses running their daily operations on Zaki System.",
          )}
        />
        <TenantCard tenants={tenants} />
      </SectionShell>
    </section>
  );
}
