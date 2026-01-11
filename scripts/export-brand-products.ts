import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { brands, type ProductCategory } from "../lib/data";

type Row = {
  brand: string;
  brand_slug: string;
  category_path_en: string;
  category_path_ar: string;
  category_name_en: string;
  category_name_ar: string;
  category_slug: string;
  image: string;
  depth: number;
};

function csvEscape(value: string) {
  // RFC4180-ish: wrap in quotes if needed, escape double quotes
  if (value.includes('"') || value.includes(",") || value.includes("\n") || value.includes("\r")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function toPath(parts: string[]) {
  return parts.join(" > ");
}

function walkCategories(
  brandName: string,
  brandSlug: string,
  categories: ProductCategory[],
  pathEn: string[],
  pathAr: string[],
  depth: number,
  rows: Row[],
) {
  for (const cat of categories) {
    const nextPathEn = [...pathEn, cat.name_en];
    const nextPathAr = [...pathAr, cat.name_ar || cat.name_en];
    rows.push({
      brand: brandName,
      brand_slug: brandSlug,
      category_path_en: toPath(nextPathEn),
      category_path_ar: toPath(nextPathAr),
      category_name_en: cat.name_en,
      category_name_ar: cat.name_ar || cat.name_en,
      category_slug: cat.slug,
      image: cat.image ?? "",
      depth,
    });
    if (cat.children?.length) {
      walkCategories(brandName, brandSlug, cat.children, nextPathEn, nextPathAr, depth + 1, rows);
    }
  }
}

const rows: Row[] = [];
for (const brand of brands) {
  walkCategories(brand.name, brand.slug, brand.categories, [], [], 0, rows);
}

const headers: (keyof Row)[] = [
  "brand",
  "brand_slug",
  "category_path_en",
  "category_path_ar",
  "category_name_en",
  "category_name_ar",
  "category_slug",
  "image",
  "depth",
];

const csv =
  headers.join(",") +
  "\n" +
  rows
    .map((r) =>
      headers
        .map((h) => csvEscape(String(r[h] ?? "")))
        .join(","),
    )
    .join("\n") +
  "\n";

// Write to repo root for easy sharing
const outPath = resolve(__dirname, "../../brand_products.csv");
writeFileSync(outPath, csv, "utf8");
console.log(`Wrote ${rows.length} rows to ${outPath}`);

