/** Items without a slug have no screen yet. */
export type Step = { label: string; slug?: string; progress?: number };
export type Group = { title: string; items: Step[]; progressLabel?: string };

export const basics: Group = {
  title: "Restaurant basics",
  items: [
    { slug: "profile", label: "Profile", progress: 20 },
    { slug: "location", label: "Location", progress: 40 },
    { slug: "website", label: "Restaurant website", progress: 60 },
    { slug: "cuisine", label: "Cuisine setup", progress: 80 },
    { slug: "account-confirmation", label: "Account Confirmation", progress: 100 },
  ],
};

export const services: Group = {
  title: "Services & opening hours",
  progressLabel: "Services & Hours",
  items: [
    { slug: "pickup", label: "Pickup", progress: 20 },
    { slug: "table-reservation", label: "Table reservation", progress: 40 },
    { slug: "on-premise", label: "On premise", progress: 60 },
    { slug: "opening-hours", label: "Opening hours", progress: 80 },
    { slug: "scheduled-orders", label: "Scheduled orders", progress: 100 },
  ],
};

export const groups: Group[] = [
  basics,
  services,
  {
    title: "Payment methods & taxes",
    progressLabel: "Payment & Taxes",
    items: [
      { slug: "taxation", label: "Taxation", progress: 50 },
      { slug: "payment-methods", label: "Payment methods", progress: 100 },
    ],
  },
  {
    title: "Taking orders",
    progressLabel: "Taking Orders",
    items: [
      { slug: "order-taking-app", label: "Order Taking App", progress: 50 },
      { slug: "alert-call", label: "Alert call", progress: 100 },
    ],
  },
  {
    title: "Menu Setup",
    progressLabel: "Menu Setup",
    items: [{ slug: "menu", label: "Menu setup", progress: 50 }, { label: "Menu upload" }],
  },
  {
    title: "Publishing",
    progressLabel: "Publishing",
    items: [
      { slug: "official-details", label: "Official details & policy", progress: 14 },
      { slug: "facebook", label: "Facebook", progress: 29 },
      { slug: "smart-links", label: "Smart links", progress: 43 },
      { slug: "sales-website", label: "Sales optimized website", progress: 57 },
      { slug: "legacy-website", label: "Legacy website", progress: 71 },
      { slug: "shared-mobile-app", label: "Shared mobile app", progress: 86 },
      { slug: "branded-mobile-app", label: "Branded mobile app", progress: 100 },
    ],
  },
  { title: "Payments", items: [] },
];
