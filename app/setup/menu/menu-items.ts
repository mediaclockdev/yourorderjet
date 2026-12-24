import { useStepState } from "../use-step-state";

export type Priced = { id: string; name: string; price: string };
export type MenuItem = {
  id: string;
  photo?: string;
  name: string;
  price: string;
  category: string;
  description: string;
  tags: string[];
  groups: string[];
  toppings: Priced[];
  options: Priced[];
  rule: string;
};

export const dietary = ["Halal", "Vegetarian", "Vegan"];
export const allergens = ["Dairy", "Gluten", "Egg", "Fish", "Shellfish", "Nuts", "Soy", "Sesame"];

export const modifierGroups = [
  { name: "Burger Extras & Toppings", detail: "4 options · Optional (up to 5)" },
  { name: "Sauces & Dips", detail: "6 options · Optional (up to 2)" },
  { name: "Choose a Side", detail: "3 options · Required (choose 1)" },
];

export const rules = ["Optional (up to 1)", "Optional (up to 3)", "Optional (no limit)", "Required (choose 1)"];

export const blankItem: MenuItem = {
  id: "new",
  name: "",
  price: "",
  category: "",
  description: "",
  tags: [],
  groups: [],
  toppings: [],
  options: [],
  rule: "Optional (up to 3)",
};

/** The sample from the design. It fills the form until the first item is saved or discarded. */
export const sampleItem: MenuItem = {
  ...blankItem,
  name: "Smoky BBQ Beef Burger",
  price: "$18.50",
  category: "Burgers & Brioche",
  description:
    "Angus beef patty, smoked cheddar, crispy bacon, caramelized onion, smoky BBQ sauce, brioche bun.",
  tags: ["Halal", "Dairy", "Gluten"],
  groups: ["Burger Extras & Toppings"],
  toppings: [
    { id: "bacon", name: "Crispy Bacon", price: "$2.50" },
    { id: "avocado", name: "Sliced Avocado", price: "$2.00" },
    { id: "jalapenos", name: "Jalapeños", price: "$1.00" },
    { id: "egg", name: "Fried Egg", price: "$1.50" },
    { id: "onion", name: "Caramelized Onion", price: "$1.50" },
  ],
  options: [
    { id: "patty", name: "Extra Beef Patty", price: "$4.50" },
    { id: "cheese", name: "Double Cheese", price: "$2.00" },
    { id: "bun", name: "Gluten-Free Bun", price: "$2.50" },
  ],
};

/** Up to 9999.99, with or without the dollar sign. */
export const PRICE_PATTERN = "\\s*\\$?\\s*\\d{1,4}(\\.\\d{1,2})?\\s*";

export const formatPrice = (price: string) =>
  new RegExp(`^(?:${PRICE_PATTERN})$`).test(price)
    ? `$${Number(price.replace("$", "")).toFixed(2)}`
    : price;

export const useMenuItems = () => useStepState<MenuItem[]>("menu.items", []);
/** The id of the item open in the form, or "new". */
export const useEditingItem = () => useStepState("menu.editing", blankItem.id);
