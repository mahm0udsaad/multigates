"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { brands, rollingElements, otherProducts, accessories, segments, getCategoriesForBrand } from "@/lib/data";

export default function MegaMenu({ onClose }: { onClose?: () => void }) {
  const [activeBrandSlug, setActiveBrandSlug] = useState(brands[0]?.slug ?? "ntn");
  const [preview, setPreview] = useState<{ titleAr: string; titleEn?: string; image?: string | null } | null>(null);

  const activeBrand = useMemo(
    () => brands.find((b) => b.slug === activeBrandSlug) ?? brands[0],
    [activeBrandSlug],
  );

  const activeBrandCategories = useMemo(() => getCategoriesForBrand(activeBrandSlug), [activeBrandSlug]);

  const renderCategories = (items: typeof activeBrandCategories, depth = 0) => {
    const nested = depth > 0;
    return (
      <ul
        className={
          nested
            ? "mt-2 space-y-1 mr-3 pr-3 border-r border-gray-100"
            : "space-y-2"
        }
      >
        {items.map((cat) => (
          <li key={`${depth}-${cat.slug}`}>
            <Link
              href={`/products/brands/${activeBrandSlug}/${cat.slug}`}
              className={[
                "block rounded-lg px-3 py-2 transition-colors",
                nested
                  ? "text-gray-600 hover:text-blue-600 hover:bg-gray-50 text-sm font-semibold"
                  : "text-gray-800 hover:text-blue-600 hover:bg-gray-50 text-sm font-bold",
              ].join(" ")}
              onClick={onClose}
              onMouseEnter={() =>
                setPreview({ titleAr: cat.name_ar, titleEn: cat.name_en, image: cat.image })
              }
            >
              <span className="font-arabic">{cat.name_ar || cat.name_en}</span>
              <span className="text-xs text-gray-400 mr-2">({cat.name_en})</span>
            </Link>
            {cat.children?.length ? renderCategories(cat.children, depth + 1) : null}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-10 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Column 1: Brands */}
        <div className="md:col-span-3">
          <h3 className="font-extrabold text-sm tracking-wider text-blue-900 mb-6 border-b pb-2 font-arabic">العلامات التجارية</h3>
          <ul className="space-y-2 max-h-[60vh] overflow-auto pr-2">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link 
                  href={`/products/brands/${brand.slug}`}
                  className={`text-sm font-bold transition-colors block rounded-lg px-3 py-2 ${
                    activeBrandSlug === brand.slug
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                  onClick={onClose}
                  onMouseEnter={() => {
                    setActiveBrandSlug(brand.slug);
                    setPreview(null);
                  }}
                >
                  <span className="font-bold">{brand.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Brand Categories (hover brand -> show categories) */}
        <div className="md:col-span-4">
          <h3 className="font-extrabold text-sm tracking-wider text-blue-900 mb-6 border-b pb-2 font-arabic">
            منتجات {activeBrand?.name}
          </h3>
          <div className="max-h-[60vh] overflow-auto pr-2">
            {activeBrandCategories.length ? (
              renderCategories(activeBrandCategories)
            ) : (
              <div className="text-sm text-gray-400 font-arabic">لا توجد بيانات حالياً.</div>
            )}
          </div>
          <div className="mt-4">
            <Link
              href={`/products/brands/${activeBrandSlug}`}
              className="text-xs font-extrabold text-blue-600 hover:text-blue-700 font-arabic"
              onClick={onClose}
            >
              عرض كل منتجات {activeBrand?.name}
            </Link>
          </div>
        </div>

        {/* Column 3: Other groups */}
        <div className="md:col-span-3 space-y-8">
          <div>
            <h3 className="font-extrabold text-sm tracking-wider text-blue-900 mb-4 border-b pb-2 font-arabic">عناصر الدحرجة</h3>
            <ul className="space-y-2">
              {rollingElements.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/products/rolling-elements/${item.slug}`}
                    className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors block text-sm font-semibold rounded-lg px-3 py-2"
                    onClick={onClose}
                    onMouseEnter={() =>
                      setPreview({ titleAr: item.name_ar, titleEn: item.name_en, image: item.image })
                    }
                  >
                    <span className="font-arabic">{item.name_ar}</span>
                    <span className="text-xs text-gray-400 mr-2">({item.name_en})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-extrabold text-sm tracking-wider text-blue-900 mb-6 border-b pb-2 font-arabic">منتجات أخرى</h3>
            <ul className="space-y-3">
              {otherProducts.map((item) => (
                <li key={item.slug}>
                  <Link 
                    href={`/products/other/${item.slug}`}
                    className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors block text-sm font-semibold rounded-lg px-3 py-2"
                    onClick={onClose}
                    onMouseEnter={() =>
                      setPreview({ titleAr: item.name_ar, titleEn: item.name_en, image: item.image })
                    }
                  >
                    <span className="font-arabic">{item.name_ar}</span>
                    <span className="text-xs text-gray-400 mr-2">({item.name_en})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Column 4: Preview + Accessories + Segments */}
        <div className="md:col-span-2 space-y-8">
          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-3">
            <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-white border border-gray-100">
              {preview?.image ? (
                <Image
                  src={preview.image}
                  alt={preview.titleAr}
                  fill
                  className="object-contain p-4"
                  sizes="200px"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm font-extrabold font-arabic">
                  معاينة الصورة
                </div>
              )}
            </div>
            <div className="mt-3">
              <div className="text-sm font-extrabold text-gray-900 font-arabic line-clamp-2">
                {preview?.titleAr ?? "اختر منتجاً للمعاينة"}
              </div>
              <div className="text-xs text-gray-400 line-clamp-1">{preview?.titleEn ?? ""}</div>
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-sm tracking-wider text-blue-900 mb-6 border-b pb-2 font-arabic">الإكسسوارات</h3>
            <ul className="space-y-3">
              {accessories.map((item) => (
                <li key={item.slug}>
                  <Link 
                    href={`/products/accessories/${item.slug}`}
                    className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors block text-sm font-semibold rounded-lg px-3 py-2"
                    onClick={onClose}
                    onMouseEnter={() =>
                      setPreview({ titleAr: item.name_ar, titleEn: item.name_en, image: item.image })
                    }
                  >
                    <span className="font-arabic">{item.name_ar}</span>
                    <span className="text-xs text-gray-400 mr-2">({item.name_en})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

           <div>
             <h3 className="font-extrabold text-sm tracking-wider text-blue-900 mb-4 border-b pb-2 font-arabic">قطاعات المحامل</h3>
              <ul className="space-y-2">
              {segments.map((item) => (
                <li key={item.slug}>
                  <span className="text-gray-500 block text-sm cursor-default font-arabic">
                    {item.name_ar}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
