/** Items without a slug have no screen yet. */
export type Step = { label: string; slug?: string; progress?: number };
export type Group = { title: string; items: Step[]; progressLabel?: string };

const names = (...labels: string[]): Step[] => labels.map((label) => ({ label }));

export const basics: Group = {
  title: "Restaurant basics",
  items: [
    { slug: "profile", label: "Profile", progress: 25 },
    { slug: "location", label: "Location", progress: 50 },
    { slug: "website", label: "Restaurant website", progress: 75 },
    { slug: "cuisine", label: "Cuisine setup", progress: 100 },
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
  { title: "Taking orders", items: names("Order taking app", "Alert call") },
  {
    title: "Menu Setup",
    progressLabel: "Menu Setup",
    items: [{ slug: "menu", label: "Menu setup", progress: 50 }, ...names("Menu upload")],
  },
  {
    title: "Publishing",
    items: names(
      "Official details & policy",
      "Facebook",
      "Smart links",
      "Sales optimized website",
      "Legacy website",
      "Shared mobile app",
      "Branded mobile app",
    ),
  },
  { title: "Payments", items: [] },
];
