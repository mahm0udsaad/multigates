import Link from "next/link";
import Image from "next/image";
import { brands, getCategoriesForBrand, type ProductCategory } from "@/lib/data";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const { brand: brandSlug } = await params;
  const brand = brands.find((b) => b.slug === brandSlug);
  const categories = getCategoriesForBrand(brandSlug);

  if (!brand) {
    notFound();
  }

  const leafCategories = categories.filter((c) => !c.children?.length);
  const groupedCategories = categories.filter((c) => c.children?.length);

  const CategoryCard = ({ cat }: { cat: ProductCategory }) => (
    <Link
      key={cat.slug}
      href={`/products/brands/${brandSlug}/${cat.slug}`}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 overflow-hidden flex flex-col"
    >
      <div className="aspect-square relative bg-gray-50 border-b border-gray-100 p-6 group-hover:bg-blue-50/50 transition-colors">
        {cat.image ? (
          <Image
            src={cat.image}
            alt={cat.name_ar || cat.name_en}
            fill
            className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-300">
            <span className="text-sm font-semibold font-arabic">الصورة غير متوفرة</span>
          </div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-lg mb-2 line-clamp-2 font-arabic">
            {cat.name_ar || cat.name_en}
          </h3>
          <p className="text-sm text-gray-400">{cat.name_en}</p>
          {cat.children?.length ? (
            <p className="mt-2 text-xs text-blue-600 font-bold font-arabic">
              يحتوي على أقسام فرعية ({cat.children.length})
            </p>
          ) : null}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-50 text-blue-600 font-extrabold text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 font-arabic">
          عرض التفاصيل <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </Link>
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container mx-auto px-4">
           <Link href="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 transition-colors font-semibold font-arabic">
             <ArrowRight className="w-4 h-4" /> رجوع للمنتجات
           </Link>
           <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-2">{brand.name}</h1>
           <p className="text-xl text-gray-500 font-arabic">استعرض منتجات {brand.name}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {categories.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center text-gray-500 font-arabic">
            لا توجد بيانات منتجات لهذه العلامة التجارية حالياً.
          </div>
        ) : (
          <div className="space-y-12">
            {leafCategories.length ? (
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="text-xl font-extrabold text-gray-900 font-arabic">الأقسام</h2>
                  <div className="h-px bg-gray-200 flex-1" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {leafCategories.map((cat) => (
                    <CategoryCard key={cat.slug} cat={cat} />
                  ))}
                </div>
              </section>
            ) : null}

            {groupedCategories.length ? (
              <section className="space-y-6">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-extrabold text-gray-900 font-arabic">مجموعات المنتجات</h2>
                  <div className="h-px bg-gray-200 flex-1" />
                </div>

                <div className="space-y-4">
                  {groupedCategories.map((group) => (
                    <details
                      key={group.slug}
                      className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
                    >
                      <summary className="cursor-pointer select-none p-6 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-lg font-extrabold text-gray-900 font-arabic">
                            {group.name_ar || group.name_en}
                          </div>
                          <div className="text-sm text-gray-400">{group.name_en}</div>
                        </div>
                        <Link
                          href={`/products/brands/${brandSlug}/${group.slug}`}
                          className="shrink-0 text-sm font-extrabold text-blue-600 hover:text-blue-700 font-arabic"
                        >
                          عرض المجموعة
                        </Link>
                      </summary>

                      <div className="px-6 pb-6">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                          {(group.children ?? []).map((child) => (
                            <CategoryCard key={child.slug} cat={child} />
                          ))}
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
