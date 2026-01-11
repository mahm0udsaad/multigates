import Link from "next/link";
import Image from "next/image";
import { brands, rollingElements, otherProducts, accessories, segments } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-white border-b border-gray-200 py-16">
        <div className="container mx-auto px-4">
           <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 font-arabic">المنتجات</h1>
           <p className="text-xl text-gray-500 max-w-2xl font-arabic">استعرض مجموعتنا من الرولمان بلي وعناصر الدحرجة والإكسسوارات الصناعية.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 space-y-16">
        {/* Brands */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900 font-arabic">العلامات التجارية</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {brands.map((brand) => (
              <Link 
                key={brand.slug}
                href={`/products/brands/${brand.slug}`}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 text-center flex flex-col items-center justify-center aspect-[3/2] group"
              >
                <span className="text-xl font-bold text-gray-600 group-hover:text-blue-600 transition-colors">{brand.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Rolling Elements */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900 font-arabic">عناصر الدحرجة</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {rollingElements.map((item) => (
              <Link 
                key={item.slug}
                href={`/products/rolling-elements/${item.slug}`} 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col items-center group"
              >
                 <div className="relative w-full h-40 mb-4 bg-gray-50 rounded-lg p-4 group-hover:bg-blue-50 transition-colors">
                   {item.image ? (
                     <Image src={item.image} alt={item.name_en} fill className="object-contain p-2" />
                   ) : (
                     <div className="flex items-center justify-center h-full text-gray-300 font-semibold font-arabic">لا توجد صورة</div>
                   )}
                 </div>
                <span className="font-extrabold text-gray-700 group-hover:text-blue-600 transition-colors text-lg font-arabic text-center">{item.name_ar}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Other Products */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900 font-arabic">منتجات أخرى</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {otherProducts.map((item) => (
              <Link 
                key={item.slug}
                href={`/products/other/${item.slug}`} 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col items-center group"
              >
                 <div className="relative w-full h-40 mb-4 bg-gray-50 rounded-lg p-4 group-hover:bg-blue-50 transition-colors">
                   {item.image ? (
                     <Image src={item.image} alt={item.name_en} fill className="object-contain p-2" />
                   ) : (
                     <div className="flex items-center justify-center h-full text-gray-300 font-semibold font-arabic">لا توجد صورة</div>
                   )}
                 </div>
                <span className="font-extrabold text-gray-700 group-hover:text-blue-600 transition-colors text-lg text-center font-arabic">{item.name_ar}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Accessories */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900 font-arabic">الإكسسوارات</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {accessories.map((item) => (
              <Link 
                key={item.slug}
                href={`/products/accessories/${item.slug}`} 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col items-center group"
              >
                 <div className="relative w-full h-40 mb-4 bg-gray-50 rounded-lg p-4 group-hover:bg-blue-50 transition-colors">
                   {item.image ? (
                     <Image src={item.image} alt={item.name_en} fill className="object-contain p-2" />
                   ) : (
                     <div className="flex items-center justify-center h-full text-gray-300 font-semibold font-arabic">لا توجد صورة</div>
                   )}
                 </div>
                <span className="font-extrabold text-gray-700 group-hover:text-blue-600 transition-colors text-lg font-arabic text-center">{item.name_ar}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Segments */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900 font-arabic">قطاعات المحامل</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {segments.map((item) => (
              <div 
                key={item.slug}
                className="bg-blue-900 p-6 rounded-xl text-center text-white shadow-md hover:bg-blue-800 transition-colors"
              >
                <span className="font-extrabold text-lg font-arabic">{item.name_ar}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
