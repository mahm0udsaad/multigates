import Image from "next/image";
import Link from "next/link";
import { brands, companyInfo, findCategoryInBrand, type ProductCategory } from "@/lib/data";
import { notFound } from "next/navigation";
import { Phone, MessageCircle, FileText, ArrowLeft, CheckCircle2 } from "lucide-react";

export default async function CategoryPage({ 
  params 
}: { 
  params: Promise<{ brand: string; category: string }> 
}) {
  const { brand: brandSlug, category: categorySlug } = await params;
  
  const brand = brands.find((b) => b.slug === brandSlug);
  const category = findCategoryInBrand(brandSlug, categorySlug);

  if (!brand || !category) {
    notFound();
  }

  const childCategories = category.children ?? [];

  const CategoryLinkCard = ({ cat }: { cat: ProductCategory }) => (
    <Link
      href={`/products/brands/${brandSlug}/${cat.slug}`}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden"
    >
      <div className="aspect-[4/3] relative bg-gray-50 border-b border-gray-100">
        {cat.image ? (
          <Image src={cat.image} alt={cat.name_ar || cat.name_en} fill className="object-contain p-4" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm font-extrabold font-arabic">
            الصورة غير متوفرة
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors font-arabic line-clamp-2">
          {cat.name_ar || cat.name_en}
        </div>
        <div className="text-xs text-gray-400 line-clamp-1">{cat.name_en}</div>
        {cat.children?.length ? (
          <div className="mt-2 text-xs text-blue-600 font-bold font-arabic">
            أقسام فرعية ({cat.children.length})
          </div>
        ) : null}
      </div>
    </Link>
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2 font-arabic">
          <Link href="/products" className="hover:text-blue-600 transition-colors">المنتجات</Link> 
          <span className="text-gray-300">/</span>
          <Link href={`/products/brands/${brandSlug}`} className="hover:text-blue-600 transition-colors">{brand.name}</Link> 
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-extrabold">{category.name_ar}</span>
        </nav>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Section */}
            <div className="relative aspect-square lg:aspect-auto bg-gray-50 border-r border-gray-100 p-12 flex items-center justify-center">
               <div className="absolute inset-0 bg-white/50 pattern-grid-lg opacity-10"></div>
               {category.image ? (
                 <div className="relative w-full h-full max-h-[500px]">
                   <Image 
                     src={category.image} 
                     alt={category.name_ar} 
                     fill 
                     className="object-contain hover:scale-105 transition-transform duration-700"
                     priority
                   />
                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center h-full text-gray-300">
                   <span className="text-xl font-extrabold font-arabic">الصورة غير متوفرة حالياً</span>
                 </div>
               )}
            </div>

            {/* Details Section */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white">
              <div className="mb-8">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold mb-4">
                  {brand.name}
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                  {category.name_ar}
                </h1>
                <h2 className="text-base text-gray-400">{category.name_en}</h2>
              </div>
              
              <div className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100 mb-8">
                <h3 className="font-extrabold text-blue-900 mb-3 flex items-center gap-2 font-arabic">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" /> وصف المنتج
                </h3>
                <p className="text-gray-600 leading-relaxed font-arabic">
                  {category.name_ar} من {brand.name}. للحصول على المقاسات والتوفر والسعر، تواصل معنا عبر واتساب أو الاتصال المباشر.
                </p>
              </div>

              {childCategories.length ? (
                <div className="mb-8">
                  <h3 className="font-extrabold text-gray-900 mb-4 font-arabic">الأقسام الفرعية</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {childCategories.map((child) => (
                      <CategoryLinkCard key={child.slug} cat={child} />
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a 
                    href={`https://wa.me/${companyInfo.whatsapp.replace('+', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-900/10 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-arabic">استعلام واتساب</span>
                  </a>
                  <a 
                    href={`tel:${companyInfo.phones[0]}`}
                    className="bg-blue-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/10 flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span className="font-arabic">اتصل بالمبيعات</span>
                  </a>
                </div>
                <button 
                  className="w-full bg-white text-gray-800 border-2 border-gray-200 px-6 py-4 rounded-xl font-bold hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  <span className="font-arabic">طلب عرض سعر / داتا شيت</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
