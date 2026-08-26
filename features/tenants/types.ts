export interface Tenant {
  id: string;
  tenant_name: string;
  logo_url: string | null;
  template_key: string;
  description: string | null;
  favicon_url: string | null;
  store_url: string;
  locale: string;
  is_demo: boolean;
}
