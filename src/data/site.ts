import type { PhotoKey } from "./photos";

// All editable site content lives here.
//
// Sources for the business facts (checked December 2026):
// - Name, phone, Kalanki location, Facebook page: facebook.com/99foodieshub99,
//   Yandex Maps and the Kata Khane (katajaam.com) listing.
// - "Open until 9:30 PM": Yandex Maps. The opening time below is a placeholder.
// - Map pin: Kata Khane listing (OpenStreetMap / Overture data). Confirm on site.
// - Menu items and prices are a sample for the demo. Replace with the real menu.
// - Food photos are Pexels stock placeholders (see src/assets/stock/CREDITS.md).

export const site = {
  name: "99 Foodies Hub",
  tagline: "Come hungry. Stay for the lights.",
  area: "Khasi Bazar, Kalanki",
  city: "Kathmandu-14, Nepal",
  phone: "+977 976-1722630",
  phoneHref: "tel:+9779761722630",
  // Booking form opens WhatsApp to this number. Confirm the number uses WhatsApp.
  whatsapp: "9779761722630",
  email: "99foodieshub@gmail.com",
  facebook: "https://www.facebook.com/99foodieshub99/",
  hours: [
    { days: "Every day", time: "10:00 AM – 9:30 PM" },
    { days: "Home delivery", time: "Till 9:30 PM" },
  ],
  hoursShort: "Open daily till 9:30 PM",
  // Used by the live "open now" badge, in Kathmandu time (24-hour clock).
  opens: { hour: 10, minute: 0, label: "10:00 AM" },
  closes: { hour: 21, minute: 30, label: "9:30 PM" },
  map: {
    lat: 27.689551,
    lng: 85.284397,
  },
} as const;

export const mapEmbedUrl = `https://www.google.com/maps?q=${site.map.lat},${site.map.lng}&z=17&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.map.lat},${site.map.lng}`;

export const navLinks = [
  { href: "#dishes", label: "Dishes" },
  { href: "#menu", label: "Menu" },
  { href: "#courtyard", label: "The courtyard" },
  { href: "#book", label: "Book" },
  { href: "#visit", label: "Visit" },
] as const;

export const features = [
  { icon: "leaf", label: "Garden seating", note: "Tables along a terraced path" },
  { icon: "hut", label: "The bamboo hut", note: "Raised seating for groups" },
  { icon: "scooter", label: "Home delivery", note: "Call, and we bring it over" },
  { icon: "music", label: "Live music", note: "Open mic and acoustic nights" },
] as const;

export type Dish = {
  nepali: string;
  name: string;
  description: string;
  price: number;
  photo: PhotoKey;
};

export const signatureDishes: Dish[] = [
  {
    nepali: "झोल मःम",
    name: "Jhol Momo",
    description: "Chicken momo steamed to order, in a warm sesame and tomato broth.",
    price: 220,
    photo: "jholMomo",
  },
  {
    nepali: "सेकुवा",
    name: "Chicken Sekuwa",
    description: "Marinated overnight, grilled over charcoal, served with beaten rice.",
    price: 350,
    photo: "sekuwa",
  },
  {
    nepali: "चाउमिन",
    name: "Chicken Chowmein",
    description: "Wok-tossed noodles with cabbage, carrot and spring onion.",
    price: 180,
    photo: "chowmein",
  },
  {
    nepali: "मसला चिया",
    name: "Masala Chiya",
    description: "Milk tea boiled with ginger, cardamom and clove. By the glass.",
    price: 50,
    photo: "chiya",
  },
];

export type MenuItem = {
  name: string;
  price: number;
  note?: string;
  veg?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  nepali: string;
  blurb: string;
  photo: PhotoKey;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "momo",
    photo: "momoDark",
    label: "Momo",
    nepali: "मःम",
    blurb: "Hand-folded every morning. Steamed, fried, in jhol or tossed in chilli.",
    items: [
      { name: "Buff Steam Momo", price: 160, note: "10 pieces, tomato achar" },
      { name: "Chicken Steam Momo", price: 180, note: "10 pieces, tomato achar" },
      { name: "Veg Steam Momo", price: 140, note: "Cabbage, paneer, spring onion", veg: true },
      { name: "Chicken Jhol Momo", price: 220, note: "Sesame and tomato broth" },
      { name: "Chicken C-Momo", price: 240, note: "Fried, then tossed in chilli sauce" },
      { name: "Buff Kothey Momo", price: 200, note: "Pan-fried on one side" },
    ],
  },
  {
    id: "newari",
    photo: "copperBowl",
    label: "Newari khaja",
    nepali: "नेवारी खाजा",
    blurb: "Kathmandu valley snacks, made the way the valley eats them.",
    items: [
      { name: "Samay Baji Set", price: 450, note: "Beaten rice, choila, bara, egg, aalu, achar" },
      { name: "Chicken Choila", price: 320, note: "Grilled, mustard oil, timur" },
      { name: "Buff Choila", price: 300, note: "Smoky and hot" },
      { name: "Bara with Egg", price: 180, note: "Black lentil patty" },
      { name: "Chicken Chatamari", price: 250, note: "Rice crepe, minced chicken, egg" },
      { name: "Aalu Tama", price: 180, note: "Potato and bamboo shoot curry", veg: true },
    ],
  },
  {
    id: "fast-food",
    photo: "friedChicken",
    label: "Fast food",
    nepali: "फास्ट फूड",
    blurb: "Quick plates for lunch breaks and late cravings.",
    items: [
      { name: "Chicken Chowmein", price: 180, note: "Wok-tossed noodles" },
      { name: "Veg Chowmein", price: 150, veg: true },
      { name: "Chicken Chilli", price: 350, note: "Dry or with gravy" },
      { name: "Chicken Burger", price: 300, note: "With fries" },
      { name: "Veg Burger", price: 250, note: "With fries", veg: true },
      { name: "Chicken Sandwich", price: 260, note: "Grilled, with coleslaw" },
      { name: "French Fries", price: 160, veg: true },
      { name: "Chicken Pizza", price: 450, note: '8", thin crust' },
    ],
  },
  {
    id: "grill",
    photo: "skewers",
    label: "Grill & sekuwa",
    nepali: "सेकुवा",
    blurb: "Charcoal-grilled and best shared under the lights.",
    items: [
      { name: "Chicken Sekuwa", price: 350, note: "Marinated overnight" },
      { name: "Pork Sekuwa", price: 400, note: "With beaten rice and radish achar" },
      { name: "Buff Sukuti Sadeko", price: 380, note: "Dried meat, onion, chilli, lemon" },
      { name: "Chicken Wings", price: 380, note: "6 pieces, spicy or BBQ" },
      { name: "Bhatmas Sadeko", price: 150, note: "Roasted soybean salad", veg: true },
      { name: "Peanut Sadeko", price: 160, veg: true },
    ],
  },
  {
    id: "drinks",
    photo: "chiyaSun",
    label: "Drinks",
    nepali: "पेय",
    blurb: "Chiya by the glass, coffee and cold drinks for warm evenings.",
    items: [
      { name: "Masala Chiya", price: 50, veg: true },
      { name: "Black Tea", price: 40, veg: true },
      { name: "Milk Coffee", price: 120, veg: true },
      { name: "Cold Coffee", price: 200, veg: true },
      { name: "Lemon Soda", price: 120, veg: true },
      { name: "Mint Lemonade", price: 160, veg: true },
      { name: "Sweet Lassi", price: 150, veg: true },
    ],
  },
];

export const formatPrice = (price: number) => `Rs ${price.toLocaleString("en-IN")}`;
