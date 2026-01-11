import Image from "next/image";
import Link from "next/link";
import { rollingElements, otherProducts, accessories, companyInfo } from "@/lib/data";
import { notFound } from "next/navigation";
import { Phone, MessageCircle, FileText, CheckCircle2 } from "lucide-react";

export default async function GenericProductPage({ 
  params 
}: { 
  params: Promise<{ group: string; slug: string }> 
}) {
  const { group, slug } = await params;

  let item;
  let groupName;
  let groupLink;
  let groupNameAr;

  switch (group) {
    case "rolling-elements":
      item = rollingElements.find((i) => i.slug === slug);
      groupName = "Rolling Elements";
      groupLink = "/products/rolling-elements"; // Just hypothetical link, actually goes to hub anchor if we had one, but breadcrumb is fine
      groupNameAr = "عناصر الدحرجة";
      break;
    case "other":
      item = otherProducts.find((i) => i.slug === slug);
      groupName = "Other Products";
      groupLink = "/products/other";
      groupNameAr = "منتجات أخرى";
      break;
    case "accessories":
      item = accessories.find((i) => i.slug === slug);
      groupName = "Accessories";
      groupLink = "/products/accessories";
      groupNameAr = "الإكسسوارات";
      break;
    default:
      notFound();
  }

  if (!item) {
    notFound();
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2 font-arabic">
          <Link href="/products" className="hover:text-blue-600 transition-colors">المنتجات</Link> 
          <span className="text-gray-300">/</span>
          <span className="text-gray-500">{groupNameAr}</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-extrabold">{item.name_ar}</span>
        </nav>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Section */}
            <div className="relative aspect-square lg:aspect-auto bg-gray-50 border-r border-gray-100 p-12 flex items-center justify-center">
               <div className="absolute inset-0 bg-white/50 pattern-grid-lg opacity-10"></div>
               {item.image ? (
                 <div className="relative w-full h-full max-h-[500px]">
                   <Image 
                     src={item.image} 
                     alt={item.name_ar} 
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
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-extrabold mb-4 font-arabic">
                  {groupNameAr}
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                  {item.name_ar}
                </h1>
                <h2 className="text-base text-gray-400">{item.name_en}</h2>
              </div>
              
              <div className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100 mb-8">
                <h3 className="font-extrabold text-blue-900 mb-3 flex items-center gap-2 font-arabic">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" /> نبذة
                </h3>
                <p className="text-gray-600 leading-relaxed font-arabic">
                  {item.name_ar} متوفر بمقاسات ومواصفات متعددة. تواصل معنا لمعرفة التفاصيل والتوفر والسعر.
                </p>
              </div>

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
                  <span className="font-arabic">طلب عرض سعر</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
