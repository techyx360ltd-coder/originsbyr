import { PRODUCTS, type Product } from "@/lib/data/products";

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  photo: string;
  productId: string;
}

export interface TestimonialWithProduct extends Testimonial {
  product: Product;
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=80`;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-001",
    name: "Tunde A.",
    quote:
      "Hands down the finest agbada I've owned. The embroidery is so clean and it sits beautifully.",
    photo: unsplash("photo-1507003211169-0a1dd7228f2d"),
    productId: "p-005",
  },
  {
    id: "t-002",
    name: "Adaeze O.",
    quote:
      "Wore my iro and buba to a wedding in London and got compliments all night. True to size.",
    photo: unsplash("photo-1589156229687-496a31ad1d1f"),
    productId: "p-010",
  },
  {
    id: "t-003",
    name: "Femi B.",
    quote:
      "The senator fits perfectly and the fabric feels premium. Delivery to Toronto was quick too.",
    photo: unsplash("photo-1594938298603-c8148c4dae35"),
    productId: "p-007",
  },
  {
    id: "t-004",
    name: "Chiamaka E.",
    quote:
      "The kaftan is light, breathable and the adire print is even richer in person.",
    photo: unsplash("photo-1531123897727-8f129e1688ce"),
    productId: "p-001",
  },
  {
    id: "t-005",
    name: "Kola S.",
    quote:
      "Classy watch, great weight on the wrist. Packaging felt like a proper luxury gift.",
    photo: unsplash("photo-1617137968427-85924c800a22"),
    productId: "p-009",
  },
  {
    id: "t-006",
    name: "Ngozi K.",
    quote:
      "My clutch arrived in Houston beautifully wrapped. The beadwork is stunning up close.",
    photo: unsplash("photo-1539109136881-3be0616acf4b"),
    productId: "p-008",
  },
];

export function getTestimonials(): TestimonialWithProduct[] {
  return TESTIMONIALS.flatMap((testimonial) => {
    const product = PRODUCTS.find((p) => p.id === testimonial.productId);
    return product ? [{ ...testimonial, product }] : [];
  });
}
