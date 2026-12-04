export const site = {
  name: "Bluebird",
  descriptor: "Coffee bar & bakery",
  tagline:
    "Good coffee, fresh bakes, and a welcoming neighborhood spot in Vadaj.",
  address: ["Near Café Coffee Day, Vadaj", "Ahmedabad, Gujarat, India"],
  mapQuery: "Café Coffee Day, Vadaj, Ahmedabad, Gujarat, India",
  phone: "+00 000 000 0000",
  email: "hello@bluebird.example",
  instagram: "@bluebirdcoffeebar",
  currency: "$",
};

export const today = [
  { label: "Pour-over", value: "Ethiopia Guji, washed" },
  { label: "Out of the oven", value: "Cardamom bun, 7:30" },
  { label: "Seasonal", value: "Orange blossom cortado" },
];

export type MenuItem = { name: string; price: number; note: string };
export type MenuSection = { title: string; image: string; imageAlt: string; items: MenuItem[] };

export const menu: MenuSection[] = [
  {
    title: "Espresso",
    image: "/images/coffee-cup.jpg",
    imageAlt: "A cup of freshly brewed espresso-based coffee",
    items: [
      { name: "Espresso", price: 3, note: "House blend, double shot" },
      { name: "Cortado", price: 3.75, note: "Equal parts espresso and milk" },
      { name: "Flat white", price: 4.5, note: "Silky microfoam, double shot" },
      { name: "Latte", price: 4.75, note: "Oat, whole or almond milk" },
      { name: "Mocha", price: 5.25, note: "Dark chocolate, steamed milk" },
    ],
  },
  {
    title: "Filter & iced",
    image: "/images/coffee-hero.jpg",
    imageAlt: "Fresh coffee served in a ceramic cup",
    items: [
      { name: "Pour-over", price: 5, note: "Single origin, brewed to order" },
      { name: "Batch brew", price: 3.25, note: "Refills 1.50" },
      { name: "Cold brew", price: 4.5, note: "Steeped 18 hours" },
      { name: "Iced latte", price: 5, note: "Espresso over milk and ice" },
      { name: "Sparkling cascara", price: 4.25, note: "Coffee cherry, lime, soda" },
    ],
  },
  {
    title: "Bakery",
    image: "/images/fresh-bakes.jpg",
    imageAlt: "Freshly baked pastries ready for the morning",
    items: [
      { name: "Butter croissant", price: 3.75, note: "Laminated in house" },
      { name: "Cardamom bun", price: 4, note: "Baked at 7:30 each morning" },
      { name: "Almond twice-baked", price: 4.5, note: "Yesterday's croissant, reborn" },
      { name: "Olive oil cake", price: 4.25, note: "Slice, with citrus glaze" },
      { name: "Cheddar scone", price: 3.75, note: "Chive and black pepper" },
    ],
  },
];

export const hours = [
  { days: "Monday to Friday", time: "7:00 – 17:00" },
  { days: "Saturday", time: "8:00 – 18:00" },
  { days: "Sunday", time: "8:00 – 15:00" },
];

export const facts = [
  { term: "Roasted", detail: "Tuesdays and Fridays, a few kilos at a time" },
  { term: "Beans", detail: "Bought direct from three farms we have visited" },
  { term: "Milk", detail: "Delivered daily from a dairy 30 km away" },
  { term: "Cups", detail: "Bring your own and we take 50 off" },
];
