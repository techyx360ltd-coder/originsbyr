export type SizeUnit = "cm" | "in";

export type SizeMeasure = number | [number, number];

export interface SizeChartTable {
  id: string;
  title: string;
  note: string;
  columns: { key: string; label: string }[];
  rows: { size: string; values: Record<string, SizeMeasure> }[];
}

export const SIZE_CHART_SECTIONS: { id: string; label: string }[] = [
  { id: "body", label: "Body" },
  { id: "kaftans", label: "Kaftans" },
  { id: "shirts", label: "Shirts" },
  { id: "dresses", label: "Dresses" },
  { id: "trousers", label: "Trousers" },
  { id: "agbada", label: "Agbada" },
  { id: "senator", label: "Senator" },
  { id: "native", label: "Native" },
  { id: "caps", label: "Caps" },
  { id: "international", label: "International" },
];

/** Garment measurements in inches. Body measurements stay in product-content.ts. */
export const GARMENT_SIZE_CHARTS: SizeChartTable[] = [
  {
    id: "kaftans",
    title: "Kaftans",
    note: "Garment measurements. Kaftans are cut with room through the body.",
    columns: [
      { key: "neck", label: "Neck" },
      { key: "chest", label: "Chest" },
      { key: "sleeve", label: "Sleeve" },
      { key: "length", label: "Length" },
    ],
    rows: [
      { size: "S", values: { neck: 15.5, chest: [42, 44], sleeve: 24.5, length: 56 } },
      { size: "M", values: { neck: 16, chest: [46, 48], sleeve: 25, length: 57 } },
      { size: "L", values: { neck: 16.5, chest: [50, 52], sleeve: 25.5, length: 58 } },
      { size: "XL", values: { neck: 17, chest: [54, 56], sleeve: 26, length: 59 } },
      { size: "2XL", values: { neck: 17.5, chest: [58, 60], sleeve: 26, length: 60 } },
      { size: "3XL", values: { neck: 18, chest: [62, 64], sleeve: 26.5, length: 60 } },
    ],
  },
  {
    id: "shirts",
    title: "Shirts",
    note: "Garment measurements for linen tunics and shirts.",
    columns: [
      { key: "neck", label: "Neck" },
      { key: "chest", label: "Chest" },
      { key: "sleeve", label: "Sleeve" },
      { key: "length", label: "Length" },
    ],
    rows: [
      { size: "S", values: { neck: 15, chest: [40, 42], sleeve: 24.5, length: 29 } },
      { size: "M", values: { neck: 15.5, chest: [44, 46], sleeve: 25, length: 30 } },
      { size: "L", values: { neck: 16, chest: [48, 50], sleeve: 25.5, length: 30.5 } },
      { size: "XL", values: { neck: 16.5, chest: [52, 54], sleeve: 26, length: 31 } },
      { size: "2XL", values: { neck: 17, chest: [56, 58], sleeve: 26, length: 31.5 } },
      { size: "3XL", values: { neck: 17.5, chest: [60, 62], sleeve: 26.5, length: 32 } },
    ],
  },
  {
    id: "dresses",
    title: "Dresses",
    note: "Garment measurements. Length is measured from the shoulder to the hem.",
    columns: [
      { key: "bust", label: "Bust" },
      { key: "waist", label: "Waist" },
      { key: "hip", label: "Hip" },
      { key: "length", label: "Length" },
    ],
    rows: [
      { size: "S", values: { bust: [38, 40], waist: [32, 34], hip: [40, 42], length: 54 } },
      { size: "M", values: { bust: [42, 44], waist: [36, 38], hip: [44, 46], length: 55 } },
      { size: "L", values: { bust: [46, 48], waist: [40, 42], hip: [48, 50], length: 56 } },
      { size: "XL", values: { bust: [50, 52], waist: [44, 46], hip: [52, 54], length: 56 } },
      { size: "2XL", values: { bust: [54, 56], waist: [48, 50], hip: [56, 58], length: 57 } },
      { size: "3XL", values: { bust: [58, 60], waist: [52, 54], hip: [60, 62], length: 57 } },
    ],
  },
  {
    id: "trousers",
    title: "Trousers",
    note: "Garment measurements. Length is the outseam, from waistband to hem.",
    columns: [
      { key: "waist", label: "Waist" },
      { key: "hip", label: "Hip" },
      { key: "length", label: "Length" },
      { key: "hem", label: "Hem" },
    ],
    rows: [
      { size: "S", values: { waist: [30, 31], hip: [40, 41], length: 40, hem: 16 } },
      { size: "M", values: { waist: [32, 34], hip: [42, 44], length: 41, hem: 17 } },
      { size: "L", values: { waist: [36, 38], hip: [46, 48], length: 42, hem: 18 } },
      { size: "XL", values: { waist: [40, 42], hip: [50, 52], length: 42.5, hem: 19 } },
      { size: "2XL", values: { waist: [44, 46], hip: [54, 56], length: 43, hem: 20 } },
      { size: "3XL", values: { waist: [48, 50], hip: [58, 60], length: 43, hem: 21 } },
    ],
  },
  {
    id: "agbada",
    title: "Agbada",
    note: "Garment measurements for the outer robe. The inner top follows the shirt chart.",
    columns: [
      { key: "length", label: "Length" },
      { key: "width", label: "Width" },
      { key: "sleeve", label: "Sleeve" },
    ],
    rows: [
      { size: "S", values: { length: 48, width: 26, sleeve: 24 } },
      { size: "M", values: { length: 50, width: 28, sleeve: 25 } },
      { size: "L", values: { length: 55, width: 30, sleeve: 26 } },
      { size: "XL", values: { length: 57, width: 31, sleeve: 26 } },
      { size: "2XL", values: { length: 59, width: 32, sleeve: 26.5 } },
      { size: "3XL", values: { length: 60, width: 33, sleeve: 27 } },
    ],
  },
  {
    id: "senator",
    title: "Senator",
    note: "Garment measurements for the senator top. Trousers follow the trouser chart.",
    columns: [
      { key: "chest", label: "Chest" },
      { key: "waist", label: "Waist" },
      { key: "sleeve", label: "Sleeve" },
      { key: "length", label: "Length" },
    ],
    rows: [
      { size: "S", values: { chest: [40, 42], waist: [36, 38], sleeve: 24.5, length: 30 } },
      { size: "M", values: { chest: [44, 46], waist: [40, 42], sleeve: 25, length: 31 } },
      { size: "L", values: { chest: [48, 50], waist: [44, 46], sleeve: 25.5, length: 31.5 } },
      { size: "XL", values: { chest: [52, 54], waist: [48, 50], sleeve: 26, length: 32 } },
      { size: "2XL", values: { chest: [56, 58], waist: [52, 54], sleeve: 26, length: 32.5 } },
      { size: "3XL", values: { chest: [60, 62], waist: [56, 58], sleeve: 26.5, length: 33 } },
    ],
  },
  {
    id: "native",
    title: "Native sets",
    note: "Garment measurements for iro and buba sets. The wrapper is one width and is tied to fit.",
    columns: [
      { key: "bust", label: "Bust" },
      { key: "waist", label: "Waist" },
      { key: "hip", label: "Hip" },
      { key: "buba", label: "Buba length" },
    ],
    rows: [
      { size: "S", values: { bust: [38, 40], waist: [30, 32], hip: [40, 42], buba: 24 } },
      { size: "M", values: { bust: [42, 44], waist: [34, 36], hip: [44, 46], buba: 25 } },
      { size: "L", values: { bust: [46, 48], waist: [38, 40], hip: [48, 50], buba: 25.5 } },
      { size: "XL", values: { bust: [50, 52], waist: [42, 44], hip: [52, 54], buba: 26 } },
      { size: "2XL", values: { bust: [54, 56], waist: [46, 48], hip: [56, 58], buba: 26.5 } },
      { size: "3XL", values: { bust: [58, 60], waist: [50, 52], hip: [60, 62], buba: 27 } },
    ],
  },
  {
    id: "caps",
    title: "Caps",
    note: "Head circumference. One-size pieces are marked on the product page.",
    columns: [{ key: "head", label: "Head" }],
    rows: [
      { size: "S", values: { head: 22 } },
      { size: "M", values: { head: 22.5 } },
      { size: "L", values: { head: 23 } },
      { size: "XL", values: { head: 23.5 } },
      { size: "2XL", values: { head: 24 } },
      { size: "3XL", values: { head: 24.5 } },
    ],
  },
];

export const INTERNATIONAL_SIZE_CHART = [
  { size: "S", us: "28–30", uk: "28–30", waistCm: "71–76", hip: "36–38 in (91–96 cm)" },
  { size: "M", us: "32–34", uk: "32–34", waistCm: "81–86", hip: "40–42 in (101–106 cm)" },
  { size: "L", us: "36–38", uk: "36–38", waistCm: "91–96", hip: "44–46 in (111–116 cm)" },
  { size: "XL", us: "40–42", uk: "40–42", waistCm: "101–106", hip: "48–50 in (121–126 cm)" },
  { size: "2XL", us: "44–46", uk: "44–46", waistCm: "111–116", hip: "52–54 in (131–136 cm)" },
  { size: "3XL", us: "48–50", uk: "48–50", waistCm: "121–126", hip: "56–58 in (141–146 cm)" },
];

export const SIZE_FIT_NOTES = [
  {
    title: "Waist",
    text: "Measure around the natural waist, where trousers normally sit. US, UK, and Canadian trouser sizes use the same inch waist.",
  },
  {
    title: "Hip",
    text: "Senator wear and tailored trousers need room through the hip. If you are between sizes, choose the larger size.",
  },
  {
    title: "Length",
    text: "Outseam is measured from the top of the waistband down to the hem. Kaftan and dress length is measured from the shoulder.",
  },
  {
    title: "Between sizes",
    text: "Choose the larger size for a relaxed fit, or contact us if you need a piece adjusted.",
  },
];

export function formatSizeMeasure(value: SizeMeasure, unit: SizeUnit) {
  const convert = (amount: number) => {
    if (unit === "in") {
      const whole = Math.trunc(amount);
      return amount % 1 === 0.5 ? `${whole}½` : String(amount);
    }
    return (amount * 2.54).toFixed(1);
  };

  if (Array.isArray(value)) return `${convert(value[0])}–${convert(value[1])}`;
  return convert(value);
}

export function formatBodyRange(range: [number, number], unit: SizeUnit) {
  if (unit === "cm") return `${range[0]}–${range[1]}`;
  return `${(range[0] / 2.54).toFixed(1)}–${(range[1] / 2.54).toFixed(1)}`;
}
