"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ChevronDown } from "lucide-react";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex flex-col z-50">
          <span className="text-2xl font-extrabold text-blue-900 tracking-tight">Multi Gates</span>
          <span className="text-xs text-gray-500 tracking-wider font-arabic">مالتي جيتس للتنمية الصناعية — منذ 1995</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 h-full font-arabic">
          <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-blue-900 transition-colors h-full flex items-center">
            الرئيسية
          </Link>
          <Link href="/about" className="text-sm font-semibold text-gray-600 hover:text-blue-900 transition-colors h-full flex items-center">
            من نحن
          </Link>
          
          {/* Products Dropdown Trigger */}
          <div 
            className="h-full flex items-center"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <Link 
              href="/products" 
              className={`text-sm font-semibold transition-colors h-full flex items-center gap-1 ${isMegaMenuOpen ? 'text-blue-900' : 'text-gray-600 hover:text-blue-900'}`}
            >
              المنتجات
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
            </Link>
            {isMegaMenuOpen && <MegaMenu onClose={() => setIsMegaMenuOpen(false)} />}
          </div>

          <Link href="/catalogs" className="text-sm font-semibold text-gray-600 hover:text-blue-900 transition-colors h-full flex items-center">
            الكتالوجات
          </Link>
          <Link href="/certificates" className="text-sm font-semibold text-gray-600 hover:text-blue-900 transition-colors h-full flex items-center">
            الشهادات
          </Link>
          <Link href="/bearing-finder" className="text-sm font-semibold text-gray-600 hover:text-blue-900 transition-colors h-full flex items-center">
            ابحث عن الرولمان
          </Link>
          <Link href="/contact" className="text-sm font-semibold text-gray-600 hover:text-blue-900 transition-colors h-full flex items-center">
            تواصل معنا
          </Link>
        </nav>

        <div className="flex items-center gap-4">
           {/* Desktop Search Placeholder */}
          <button
            aria-label="بحث"
            className="hidden lg:flex items-center justify-center p-2 text-gray-400 hover:text-blue-900 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="فتح القائمة"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
}
