import { shopHref } from "@/lib/data/shop-taxonomy";

export interface MegaMenuItem {
  label: string;
  href: string;
  /** Path under /public or remote image URL. */
  image?: string;
}

export interface MegaMenuCategory {
  label: string;
  slug: string;
  href: string;
  items: MegaMenuItem[];
}

export const COLLECTIONS_MENU: MegaMenuCategory[] = [
  {
    label: "Adire",
    slug: "adire",
    href: shopHref({ collection: "adire" }),
    items: [
      {
        label: "New Arrivals",
        href: shopHref({ collection: ["adire", "new-arrivals"], sort: "newest" }),
        image: "https://images.unsplash.com/photo-1590735213920-68192a487bc2?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Adire Shirts",
        href: shopHref({ collection: "adire", category: "Shirts" }),
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Adire Dresses",
        href: shopHref({ collection: "adire", category: "Dresses" }),
        image: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Kaftans",
        href: shopHref({ collection: "adire", category: "Kaftans" }),
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Two-Piece Sets",
        href: shopHref({ collection: "adire", category: "Two-Piece Sets" }),
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Wrap Skirts",
        href: shopHref({ collection: "adire", category: "Wrap Skirts" }),
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Kimonos",
        href: shopHref({ collection: "adire", category: "Kimonos" }),
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Adire Fabrics",
        href: shopHref({ collection: "adire", category: "Adire Fabrics" }),
        image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    label: "Native",
    slug: "native",
    href: shopHref({ collection: "native" }),
    items: [
      {
        label: "New Arrivals",
        href: shopHref({ collection: ["native", "new-arrivals"], sort: "newest" }),
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Agbada",
        href: shopHref({ collection: "native", category: "Agbada" }),
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Senator",
        href: shopHref({ collection: "native", category: "Senator" }),
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Kaftans",
        href: shopHref({ category: "Kaftans" }),
        image: "https://images.unsplash.com/photo-1590735213920-68192a487bc2?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Buba & Sokoto",
        href: shopHref({ collection: "native", category: "Buba & Sokoto" }),
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Iro & Buba",
        href: shopHref({ collection: "native", category: "Iro & Buba" }),
        image: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Aso Oke",
        href: shopHref({ collection: "native", category: "Aso Oke" }),
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Caps & Fila",
        href: shopHref({ accessory: "caps" }),
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    label: "Suits",
    slug: "suits",
    href: shopHref({ collection: "suits" }),
    items: [
      {
        label: "New Arrivals",
        href: shopHref({ collection: ["suits", "new-arrivals"], sort: "newest" }),
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Two-Piece Suits",
        href: shopHref({ collection: "suits", category: "Two-Piece Suits" }),
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Three-Piece Suits",
        href: shopHref({ collection: "suits", category: "Three-Piece Suits" }),
        image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Tuxedos",
        href: shopHref({ collection: "suits", category: "Tuxedos" }),
        image: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Blazers",
        href: shopHref({ collection: "suits", category: "Blazers" }),
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Trousers",
        href: shopHref({ collection: "suits", category: "Trousers" }),
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Waistcoats",
        href: shopHref({ collection: "suits", category: "Waistcoats" }),
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Wedding Suits",
        href: shopHref({ collection: ["suits", "wedding-edit"] }),
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    label: "Accessories",
    slug: "accessories",
    href: shopHref({ accessory: "all" }),
    items: [
      {
        label: "Bags",
        href: shopHref({ accessory: "purse" }),
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Beads & Jewellery",
        href: shopHref({ category: "Beads & Jewellery" }),
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Hats & Fila",
        href: shopHref({ accessory: "caps" }),
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Gele",
        href: shopHref({ category: "Gele" }),
        image: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Shoes",
        href: shopHref({ category: "Shoes" }),
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Belts",
        href: shopHref({ category: "Belts" }),
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Scarves",
        href: shopHref({ category: "Scarves" }),
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Cufflinks",
        href: shopHref({ category: "Cufflinks" }),
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    label: "Collections",
    slug: "collections",
    href: shopHref({ collection: "new-arrivals" }),
    items: [
      {
        label: "New Season",
        href: shopHref({ collection: "new-arrivals", sort: "newest" }),
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Bestsellers",
        href: shopHref({ collection: "bestsellers" }),
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Wedding Edit",
        href: shopHref({ collection: "wedding-edit" }),
        image: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Owambe Edit",
        href: shopHref({ collection: "owambe-edit" }),
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Festive Edit",
        href: shopHref({ collection: "festive-edit" }),
        image: "https://images.unsplash.com/photo-1590735213920-68192a487bc2?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Diaspora Edit",
        href: shopHref({ collection: "diaspora-edit" }),
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Limited Edition",
        href: shopHref({ collection: "limited-edition" }),
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Sale",
        href: shopHref({ collection: "sale" }),
        image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
];

export const ACCESSORIES_MENU: MegaMenuCategory[] = [
  {
    label: "Caps",
    slug: "caps",
    href: shopHref({ accessory: "caps" }),
    items: [
      {
        label: "Fila",
        href: shopHref({ accessory: "caps" }),
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Aso Oke Caps",
        href: shopHref({ accessory: "caps" }),
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Baseball Caps",
        href: shopHref({ accessory: "caps" }),
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Bucket Hats",
        href: shopHref({ accessory: "caps" }),
        image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    label: "Purse",
    slug: "purse",
    href: shopHref({ accessory: "purse" }),
    items: [
      {
        label: "Clutches",
        href: shopHref({ accessory: "purse" }),
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Beaded Purses",
        href: shopHref({ accessory: "purse" }),
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Crossbody Bags",
        href: shopHref({ accessory: "purse" }),
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Tote Bags",
        href: shopHref({ accessory: "purse" }),
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    label: "Watches",
    slug: "watches",
    href: shopHref({ accessory: "watches" }),
    items: [
      {
        label: "Classic Watches",
        href: shopHref({ accessory: "watches" }),
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Chronographs",
        href: shopHref({ accessory: "watches" }),
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Leather Strap",
        href: shopHref({ accessory: "watches" }),
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Gold Tone",
        href: shopHref({ accessory: "watches" }),
        image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    label: "New Arrivals",
    slug: "new-arrivals",
    href: shopHref({ accessory: "new-arrivals", sort: "newest" }),
    items: [
      {
        label: "Latest Caps",
        href: shopHref({ accessory: ["caps", "new-arrivals"], sort: "newest" }),
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Latest Purses",
        href: shopHref({ accessory: ["purse", "new-arrivals"], sort: "newest" }),
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "Latest Watches",
        href: shopHref({ accessory: ["watches", "new-arrivals"], sort: "newest" }),
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
      },
      {
        label: "All New Accessories",
        href: shopHref({ accessory: "new-arrivals", sort: "newest" }),
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
];
