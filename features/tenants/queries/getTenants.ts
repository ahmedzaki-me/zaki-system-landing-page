import { unstable_cache } from "next/cache";
import { createClient } from "@/core/lib/supabase/client";
import type { Tenant } from "../types";

export const getTenants = unstable_cache(
  async () => {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("tenants")
      .select(
        "id, tenant_name, logo_url, template_key, description, favicon_url, store_url, is_demo, locale",
      )
      .eq("show_in_site", true)
      .order("locale", { ascending: false });

    if (error) {
      console.error("Error fetching tenants:", error);
      return [] as Tenant[];
    }

    return data as Tenant[];
  },
  ["tenants"],
  {
    tags: ["tenants-tag"],
    revalidate: 60 * 60 * 12,
  },
);
