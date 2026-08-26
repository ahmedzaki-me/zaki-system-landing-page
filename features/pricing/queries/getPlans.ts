import { unstable_cache } from "next/cache";
import { createClient } from "@/core/lib/supabase/client";
import type { Plan } from "../types";

export const getPlans = unstable_cache(
  async () => {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("plans")
      .select("id, name, price, features")
      .order("price", { ascending: true });

    if (error) {
      console.error("Error fetching plans:", error);
      return [] as Plan[];
    }

    return data as Plan[];
  },
  ["plans"],
  {
    tags: ["plans-tag"],
    revalidate: 60 * 60 * 12,
  },
);
