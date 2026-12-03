// Facts for the homepage. Source: veon/client.json (company.contacts, socials, products_services, facts C-012, C-013, C-015)
// and design/concept.md. Nothing here is invented: no prices, reviews or extra numbers.

/** Path to a file in public/, prefixed with the site base (GitHub Pages builds use --base). */
export const asset = (p: string): string => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${p.replace(/^\//, "")}`;

export const phone = {
  display: "+38 (068) 588-77-55",
  href: "tel:+380685887755",
} as const;

export const email = {
  display: "leolandlviv@gmail.com",
  href: "mailto:leolandlviv@gmail.com",
} as const;

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/levland.ua" },
  { name: "Facebook", href: "https://www.facebook.com/levlandlviv" },
  { name: "TikTok", href: "https://www.tiktok.com/@levland_ua" },
] as const;

const mapUrl = (query: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export interface Place {
  id: string;
  num: number;
  name: string;
  title: string;
  address: string;
  locality: string;
  direction: string;
  map: string;
  /** position on the city scheme, % of the field: desktop (x, y) and phone (mx, my) */
  pin: { x: number; y: number; mx: number; my: number; side: "left" | "right" };
}

export const kindergartens: Place[] = [
  {
    id: "location-varshavska",
    num: 1,
    name: "Варшавська",
    title: "LEVLAND Варшавська",
    address: "вул. Орна, 2",
    locality: "Львів",
    direction: "Північ Львова",
    map: mapUrl("вул. Орна, 2, Львів"),
    pin: { x: 62, y: 13, mx: 44, my: 10, side: "right" },
  },
  {
    id: "location-konovaltsia",
    num: 2,
    name: "Коновальця",
    title: "LEVLAND район Коновальця",
    address: "вул. Гіпсова, 36В",
    locality: "Львів",
    direction: "Південь Львова, район Коновальця",
    map: mapUrl("вул. Гіпсова, 36В, Львів"),
    pin: { x: 62, y: 73, mx: 44, my: 74, side: "right" },
  },
  {
    id: "location-novyi-lviv",
    num: 3,
    name: "Новий Львів",
    title: "LEVLAND Новий Львів",
    address: "вул. Панаса Мирного, 33",
    locality: "Львів",
    direction: "Південний захід Львова",
    map: mapUrl("вул. Панаса Мирного, 33, Львів"),
    pin: { x: 30, y: 87, mx: 10, my: 56, side: "right" },
  },
  {
    id: "location-pasichna",
    num: 4,
    name: "Пасічна",
    title: "LEVLAND Пасічна",
    address: "вул. Пирогівка, 2",
    locality: "Львів",
    direction: "Схід Львова",
    map: mapUrl("вул. Пирогівка, 2, Львів"),
    pin: { x: 82, y: 36, mx: 90, my: 32, side: "left" },
  },
  {
    id: "location-solonka",
    num: 5,
    name: "Солонка",
    title: "LEVLAND Солонка",
    address: "вул. Кільцева, 6",
    locality: "с. Солонка, Львівська обл.",
    direction: "Львівська область, за містом",
    map: mapUrl("вул. Кільцева, 6, Солонка, Львівська область"),
    pin: { x: 68, y: 93, mx: 34, my: 92, side: "right" },
  },
];

export const school = {
  id: "school",
  name: "Школа",
  title: "LEVLAND Primary School",
  address: "вул. Пирогівка, 10",
  locality: "Львів",
  map: mapUrl("вул. Пирогівка, 10, Львів"),
  pin: { x: 86, y: 56, mx: 90, my: 52, side: "left" as const },
};

/** Footer and menu pages that come with the full site. */
export const futurePages = ["Вартість", "Команда", "Блог", "Контакти", "Політика конфіденційності"] as const;

export const nav = [
  { href: "#locations", label: "Локації" },
  { href: "#formats", label: "Формати" },
  { href: "#care", label: "Турбота" },
  { href: "#program", label: "Програма" },
  { href: "#school", label: "Школа" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const soon = "Розділ у розробці";
