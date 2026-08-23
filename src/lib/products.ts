import piece1 from "@/assets/product-1.jpg";
import piece2 from "@/assets/product-2.jpg";
import piece3 from "@/assets/product-3.jpg";

export type Product = {
  slug: string;
  name: string;
  price: number;
  note: string;
  description: string;
  fabric: string;
  fit: string;
  sizes: string[];
  image: string;
  width: number;
  height: number;
  alt: string;
};

export const products: Product[] = [
  {
    slug: "the-blazer",
    name: "The Blazer",
    price: 480,
    note: "Cream wool, single button",
    description:
      "Structured through the shoulder, relaxed everywhere else. Cut from a warm cream wool crepe that softens with wear — over a slip dress at dinner, over denim on a Sunday.",
    fabric: "Italian wool crepe",
    fit: "Relaxed, mid-hip",
    sizes: ["UK 6", "UK 8", "UK 10", "UK 12", "UK 14", "UK 16"],
    image: piece1,
    width: 961,
    height: 1280,
    alt: "Woman in a white pinstripe blazer and trousers holding a magazine outside an amber doorway",
  },
  {
    slug: "the-dinner-dress",
    name: "The Dinner Dress",
    price: 395,
    note: "Oxblood column cut",
    description:
      "A clean column in deep oxblood silk-blend satin, cut high at the neck and long through the leg. Built for candlelight, easy enough for a Tuesday.",
    fabric: "Silk-blend satin",
    fit: "Close, floor-skimming",
    sizes: ["UK 6", "UK 8", "UK 10", "UK 12", "UK 14"],
    image: piece2,
    width: 961,
    height: 1280,
    alt: "Woman in a navy sleeveless vest and wide-leg trousers courtside, holding a vintage radio",
  },
  {
    slug: "the-trouser",
    name: "The Trouser",
    price: 260,
    note: "Espresso wide-leg",
    description:
      "Wide-leg tailoring in espresso wool that behaves like loungewear. High waist, pressed crease, deep pockets that actually hold something.",
    fabric: "Wool twill",
    fit: "High-waist, wide-leg",
    sizes: ["UK 6", "UK 8", "UK 10", "UK 12", "UK 14", "UK 16"],
    image: piece3,
    width: 961,
    height: 1280,
    alt: "Woman in a burgundy stand-collar blazer courtside, holding a brown clutch",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 0,
  }).format(amount);
