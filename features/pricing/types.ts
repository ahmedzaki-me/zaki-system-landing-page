export type PlanFeatures = {
  logs: boolean;
  max_orders: number;
  online_store: boolean;
  max_employees: number;
  online_orders: boolean;
  max_images_per_item: number;
  telegram_bot: boolean;
  push_notifications: true;
};

export type Plan = {
  id: string;
  name: string;
  price: number;
  features: PlanFeatures;
};
