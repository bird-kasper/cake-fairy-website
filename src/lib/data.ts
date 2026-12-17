export const BRAND = {
  name: "Cake Fairy",
  tagline: "A Taste of Heaven",
  email: "sales@cakefairy1.com",
  instagram: "https://www.instagram.com/cakefairyzim/",
  facebook: "https://www.facebook.com/yummiliciouus",
};

/** Swap this one path to change the scrolling backdrop (hero -> gallery). */
export const BACKDROP_IMAGE = "assets/images/scroll-bg.webp";

export const BRANCHES = [
  { id: "byo", name: "Bulawayo", line: "Shop 105, Robert Mugabe Way", note: "Opposite World of Life, between 10th & 11th Avenue", phone: "+263 773 218 242", wa: "263773218242",
    map: "https://www.google.com/maps/search/?api=1&query=Cake+Fairy+Bulawayo" },
  { id: "joina", name: "Harare — Joina City", line: "Shop 208", note: "Joina City, Harare", phone: "+263 71 782 4009", wa: "263717824009",
    map: "https://www.google.com/maps/search/?api=1&query=Joina+City+Harare" },
  { id: "avondale", name: "Harare — Avondale", line: "Shop 5, Hilary House", note: "Avondale, Harare", phone: "+263 78 155 8755", wa: "263781558755",
    map: "https://www.google.com/maps/search/?api=1&query=Avondale+Harare" },
] as const;

export const HOURS = [
  ["Mon – Fri", "8:00 – 18:00"],
  ["Saturday", "8:00 – 17:00"],
  ["Sunday", "8:00 – 15:00"],
] as const;

export const wa = (num: string, text: string) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
export const MAIN_WA = BRANCHES[0].wa;

export const BAKES = [
  { title: "Wedding", copy: "Enjoy your special day with a perfect cake. We'll design it with you.", img: "assets/images/cakes/wedding.webp", msg: "I'd like to enquire about a wedding cake." },
  { title: "Customized", copy: "Tell us your theme, we'll tell your story.", img: "assets/images/cakes/customized.webp", msg: "I'd like to enquire about a customized cake." },
  { title: "Desserts", copy: "A mouth-watering finish to any meal.", img: "assets/images/cakes/desserts.webp", msg: "I'd like to enquire about desserts." },
  { title: "3D Sculpted", copy: "It looks even better in three dimensions.", img: "assets/images/cakes/3d.webp", msg: "I'd like to enquire about a 3D sculpted cake." },
];

export const STATS = [
  { value: "9+ yrs", label: "A taste of heaven" },
  { value: "10,000+", label: "Cakes baked" },
  { value: "3", label: "Branches in Bulawayo and Harare" },
  { value: "Fresh", label: "Baked to order" },
];

export const REVIEWS = [
  { name: "Mbongeni Moyo", meta: "Local Guide · 13 reviews", stars: 4, text: "Are you a lover of cakes, pancakes, donuts, cupcakes or all things flour and creamy? Cake Fairy is your place. Plan that event with peace of mind — they will bake and cream your event to your satisfaction." },
  { name: "Va Zivhave", meta: "Local Guide · 63 reviews", stars: 5, text: "It's a busy but pleasant environment. The cakes are great and delivered on time. Shout out to Tafadzwa for her excellent customer service." },
  { name: "Hloniphani Tshuma", meta: "Local Guide · 23 reviews", stars: 5, text: "It's on point. Best cakes in BYO." },
  { name: "Fidel Loco Nkobi", meta: "2 reviews", stars: 4, text: "Lovely experience, friendly staff." },
];

export const PULL_QUOTES = ["Best cakes in BYO", "Delivered on time", "Excellent customer service", "Friendly staff", "Lovely experience", "Cakes are great", "Pleasant environment"];

export const CLASSES = [
  { n: "01", title: "Baking Fundamentals", price: "$120" },
  { n: "02", title: "Cake Decorating", price: "$200" },
  { n: "03", title: "Skills Program in Wedding Cakes", price: "$250" },
];

export const FAQ = [
  { q: "How far in advance do I need to order?", a: "For a Cake Fairy Cake or Vintage Heart Cake, we recommend at least 24 hours' notice. Themed, custom or wedding cakes need more lead time — 24 to 48 hours, and for wedding cakes ideally 3 months, though shorter notice may be possible. WhatsApp your nearest branch to check a date." },
  { q: "Do you deliver?", a: "Yes, subject to availability: from $5 to $15 within the CBD and from $10 for other areas depending on distance. You can also collect from any of our three branches between 10:00 AM and 6:00 PM." },
  { q: "What if I need a cake tomorrow?", a: "WhatsApp your nearest branch directly. Depending on the day and how busy we are, short-notice orders are sometimes possible, especially the standard Cake Fairy Cake. It isn't guaranteed through the online form, so a quick chat is the fastest way to find out." },
  { q: "Are your cakes nut-free?", a: "We can't guarantee any cake is completely nut-free. All our cakes are prepared in premises where nuts are used and cross-contact is possible. If you have a nut allergy, tell us when ordering so we can advise you." },
  { q: "Can I pay in USD cash?", a: "Online orders are confirmed with full payment upfront via EcoCash, OneMoney, Visa/Mastercard, InnBucks or FBC bank transfer. If you'd rather pay cash, WhatsApp your nearest branch to arrange your order and payment in person." },
];

import galleryMeta from "./gallery.json";
export const GALLERY = (galleryMeta as { id: string; w: number; h: number }[]).map((g) => ({
  sm: `assets/images/gallery/${g.id}-sm.webp`, full: `assets/images/gallery/${g.id}.webp`, w: g.w, h: g.h,
}));

export const FLAVOURS = ["Chocolate", "Vanilla", "Lemon", "Strawberry", "Orange"];
export const COLOURS: { name: string; extra: number; swatch: string }[] = [
  { name: "Ivory", extra: 0, swatch: "#F3E9D2" },
  { name: "Classic White", extra: 0, swatch: "#FFFFFF" },
  { name: "Blush Pink", extra: 0, swatch: "#F6D9E4" },
  { name: "Gold", extra: 5, swatch: "#D4A82A" },
  { name: "Black", extra: 5, swatch: "#1B1613" },
];
export const THEMES = ["Birthday","Anniversary","Graduation","Wedding","Baby Shower","Engagement","Christening","Retirement","Congratulations","Farewell","Other"];
export const TIMES = Array.from({ length: 17 }, (_, i) => {
  const mins = 10 * 60 + i * 30; const h = Math.floor(mins / 60); const m = mins % 60;
  return `${((h + 11) % 12) + 1}:${m === 0 ? "00" : "30"} ${h >= 12 ? "PM" : "AM"}`;
});

export type MenuItem = { name: string; price: string; desc?: string; popular?: boolean; note?: string };
export type MenuCat = { name: string; note?: string; items: MenuItem[] };
export const MENU: MenuCat[] = [
  { name: "Breakfast", items: [
    { name: "All Day Breakfast", price: "$8.00", desc: "2 eggs, baked beans, toast, sliced tomato and mushroom, 2 sausages, chips" },
    { name: "Fairy Breakfast", price: "$4.00", desc: "Egg, sausage, baked beans, toast, tomato, bacon or chips", popular: true },
    { name: "Breakfast Extras", price: "from $0.50", desc: "Egg, cheese, mushroom, patty, sausage, beef, ham, bacon, avocado, baked beans", popular: true } ] },
  { name: "Sandwich", items: [ { name: "Chicken Mayo", price: "$3.00" }, { name: "Bacon & Cheese", price: "$3.00" } ] },
  { name: "Burgers & Wraps", items: [
    { name: "Big Fairy Burger", price: "$10.00", desc: "2 beef patties, mushroom, 2 slices cheese, 4 rashers of bacon, avocado, egg, lettuce, tomato, onion, Fairy sauce, burger roll, served with chips", popular: true },
    { name: "Classic Burger", price: "$3.00" }, { name: "Double Beef Burger", price: "$6.00" },
    { name: "Club Chicken Wrap", price: "$5.00", desc: "Bacon, chicken strips, Fairy sauce, lettuce" },
    { name: "Chicken Wrap", price: "$4.00", desc: "Chicken strips, peppers, lettuce" }, { name: "Fairy Kota", price: "$4.80" } ] },
  { name: "Platters", items: [
    { name: "Platter for 2", price: "$22.00", desc: "4 wings/drumsticks, pork chop, sausage, rump steak, chips" },
    { name: "Platter for 3", price: "$35.00", desc: "2 pork chops, 2 rump steaks, 2 sausages, 6 wings/drumsticks, 4 meatballs, chips" },
    { name: "Family Platter", price: "$45.00", desc: "Samoosas, spring rolls, salad, full chicken, drumsticks, beef, sausage, large chips, rump steak", popular: true } ] },
  { name: "Chicken", note: "Served with chips/rice & salad", items: [
    { name: "Wings", price: "$5.00" },
    { name: "Quarter Chicken", price: "$5.00", desc: "Juicy quarter chicken, grilled to order and served with your choice of chips", popular: true },
    { name: "Half Chicken", price: "$10.00" }, { name: "Full Chicken", price: "$15.00" } ] },
  { name: "Grill", note: "Served with chips/rice & salad", items: [
    { name: "T-Bone", price: "$9.00" }, { name: "Pork Chop", price: "$7.00" }, { name: "Ribs & Wings Combo", price: "$15.00" }, { name: "Classic Burger, Chips & Coke", price: "$5.00" } ] },
  { name: "Pasta", items: [ { name: "Chicken Alfredo", price: "$9.00", desc: "Macaroni, mushroom, bacon, chicken strips, creamy sauce" } ] },
  { name: "Pizza (Large)", items: [ { name: "Creamy Chicken Mayo", price: "$9.00" }, { name: "Chicken Mushroom", price: "$9.00" }, { name: "Meat Deluxe", price: "$9.00" }, { name: "Hawaiian", price: "$9.00" } ] },
  { name: "Hot Drinks", items: [ { name: "Cappuccino", price: "$2.00" }, { name: "Americano", price: "$1.50" }, { name: "Hot Chocolate", price: "$2.00" }, { name: "Tea", price: "$1.00" } ] },
  { name: "Cold Drinks", items: [ { name: "Water", price: "$0.50" }, { name: "Soft Drinks", price: "$1.00" }, { name: "Minute Maid", price: "$1.50" }, { name: "Slush", price: "$2.00" }, { name: "Milkshake", price: "$3.00" } ] },
  { name: "Confectionery", items: [
    { name: "Rosquillas", price: "$1.50", note: "for 3", desc: "Soft, fluffy and fresh doughnuts" }, { name: "Muffins", price: "$0.75", note: "each" }, { name: "Cupcakes", price: "$0.50", note: "each" },
    { name: "Pies", price: "$2.10", note: "each" }, { name: "Sausage Rolls", price: "$1.50" }, { name: "Samosas", price: "$0.30", note: "each" },
    { name: "Spring Rolls", price: "$0.50", note: "each" }, { name: "Pizza Slice", price: "$1.50", note: "each" }, { name: "Scones", price: "$0.50", note: "each" } ] },
  { name: "Classic Cocktails", items: [ { name: "Long Island", price: "$7.00" }, { name: "S.O.B", price: "$5.00" }, { name: "Margarita", price: "$5.00" }, { name: "Tequila Sunrise", price: "$5.00" }, { name: "Fairy Fizz", price: "$5.00" } ] },
  { name: "Mocktails", note: "All mocktails $3", items: [ { name: "Malawi Shandy", price: "$3.00" }, { name: "Pink Rose", price: "$3.00" }, { name: "Fairy Breeze", price: "$3.00" }, { name: "Single Fairy", price: "$3.00" } ] },
  { name: "Beers", items: [ { name: "Pints 350ml", price: "$2.50", desc: "Castle Lite, Black Label and more" }, { name: "Cans 500ml", price: "$3.00" }, { name: "Cans 330ml", price: "$2.00" } ] },
  { name: "Ciders", items: [ { name: "Ciders", price: "", desc: "Savanna, Belgravia, Brutal Fruit, Hunters, Bernini" } ] },
  { name: "Shooters", items: [ { name: "Gordon's / Vodka", price: "$1.00" }, { name: "Tequila Shots", price: "$1.00" }, { name: "Jägermeister", price: "$2.00" }, { name: "Hennessy", price: "$3.00" } ] },
];
export const MENU_WA = "263773009749";
export const MENU_PHOTOS = [
  "menu_20261023_090520_76bbc215.webp","menu_20261023_093545_c2e56436.webp","menu_20261023_091509_cc0d95c4.webp","menu_20261023_091111_b53cafd4.webp","menu_20261023_091718_3b3ebcca.webp",
].map((f) => `assets/images/menu/${f}`);
