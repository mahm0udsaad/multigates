"use client";

import Link from "next/link";
import { X, Search, ChevronDown, ChevronUp, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { brands, rollingElements, otherProducts, accessories } from "@/lib/data";

export default function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto animate-in slide-in-from-right duration-300">
      <div className="p-6 flex flex-col min-h-screen">
        <div className="flex justify-between items-center mb-8">
          <span className="text-xl font-extrabold text-blue-900 font-arabic">القائمة</span>
          <button onClick={onClose} className="p-2 -mr-2 text-gray-400 hover:text-gray-900">
            <X className="w-8 h-8" />
          </button>
        </div>

        <div className="mb-8 relative">
          <input
            type="text"
            placeholder="ابحث عن المنتجات..."
            className="w-full p-4 pr-12 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-right font-arabic"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute right-4 top-4 text-gray-400 w-5 h-5" />
        </div>

        <nav className="flex-1 space-y-2">
          <Link href="/" onClick={onClose} className="flex items-center justify-between text-lg font-semibold p-3 rounded-lg hover:bg-gray-50 text-gray-800 font-arabic">
            الرئيسية
            <ChevronLeft className="w-4 h-4 text-gray-300" />
          </Link>
          <Link href="/about" onClick={onClose} className="flex items-center justify-between text-lg font-semibold p-3 rounded-lg hover:bg-gray-50 text-gray-800 font-arabic">
            من نحن
            <ChevronLeft className="w-4 h-4 text-gray-300" />
          </Link>
          
          {/* Products Section */}
          <div className="border rounded-xl border-gray-100 overflow-hidden">
            <button
              onClick={() => toggleSection('products')}
              className="flex justify-between items-center w-full text-lg font-semibold p-3 text-right hover:bg-gray-50 text-gray-800 font-arabic"
            >
              <span>المنتجات</span>
              {expandedSection === 'products' ? <ChevronUp className="w-5 h-5 text-blue-600" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            
            {expandedSection === 'products' && (
              <div className="bg-gray-50 p-4 space-y-6 border-t border-gray-100">
                {/* Brands */}
                <div>
                  <h4 className="font-extrabold text-xs tracking-wider text-gray-500 mb-3 font-arabic">العلامات التجارية</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {brands.map((brand) => (
                      <li key={brand.slug}>
                        <Link href={`/products/brands/${brand.slug}`} onClick={onClose} className="text-gray-700 block py-1 text-sm font-bold hover:text-blue-600">
                          {brand.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Other Sections */}
                <div>
                   <h4 className="font-extrabold text-xs tracking-wider text-gray-500 mb-3 font-arabic">عناصر الدحرجة</h4>
                   <ul className="space-y-2">
                      {rollingElements.map(item => (
                        <li key={item.slug}>
                            <Link href={`/products/rolling-elements/${item.slug}`} onClick={onClose} className="text-gray-700 block text-sm font-semibold hover:text-blue-600 font-arabic">
                              {item.name_ar}
                            </Link>
                        </li>
                      ))}
                   </ul>
                </div>
                
                <div>
                   <h4 className="font-extrabold text-xs tracking-wider text-gray-500 mb-3 font-arabic">منتجات أخرى</h4>
                   <ul className="space-y-2">
                      {otherProducts.map(item => (
                        <li key={item.slug}>
                            <Link href={`/products/other/${item.slug}`} onClick={onClose} className="text-gray-700 block text-sm font-semibold hover:text-blue-600 font-arabic">
                              {item.name_ar}
                            </Link>
                        </li>
                      ))}
                   </ul>
                </div>

                 <div>
                   <h4 className="font-extrabold text-xs tracking-wider text-gray-500 mb-3 font-arabic">الإكسسوارات</h4>
                   <ul className="space-y-2">
                      {accessories.map(item => (
                        <li key={item.slug}>
                            <Link href={`/products/accessories/${item.slug}`} onClick={onClose} className="text-gray-700 block text-sm font-semibold hover:text-blue-600 font-arabic">
                              {item.name_ar}
                            </Link>
                        </li>
                      ))}
                   </ul>
                </div>
              </div>
            )}
          </div>

          <Link href="/catalogs" onClick={onClose} className="flex items-center justify-between text-lg font-semibold p-3 rounded-lg hover:bg-gray-50 text-gray-800 font-arabic">
            الكتالوجات
            <ChevronLeft className="w-4 h-4 text-gray-300" />
          </Link>
          <Link href="/certificates" onClick={onClose} className="flex items-center justify-between text-lg font-semibold p-3 rounded-lg hover:bg-gray-50 text-gray-800 font-arabic">
            الشهادات
            <ChevronLeft className="w-4 h-4 text-gray-300" />
          </Link>
          <Link href="/bearing-finder" onClick={onClose} className="flex items-center justify-between text-lg font-semibold p-3 rounded-lg hover:bg-gray-50 text-gray-800 font-arabic">
            ابحث عن الرولمان
            <ChevronLeft className="w-4 h-4 text-gray-300" />
          </Link>
          <Link href="/contact" onClick={onClose} className="flex items-center justify-between text-lg font-semibold p-3 rounded-lg hover:bg-gray-50 text-gray-800 font-arabic">
            تواصل معنا
            <ChevronLeft className="w-4 h-4 text-gray-300" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
