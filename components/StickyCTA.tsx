"use client";

import { Phone, MessageCircle } from "lucide-react";
import { companyInfo } from "@/lib/data";

export default function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex lg:hidden shadow-top-lg">
      <a 
        href={`tel:${companyInfo.phones[0]}`}
        className="flex-1 bg-white text-gray-800 border-t border-r border-gray-200 p-4 flex items-center justify-center gap-2 font-bold hover:bg-gray-50 transition-colors"
      >
        <Phone className="w-5 h-5 text-blue-600" />
        <span className="font-arabic">اتصال</span>
      </a>
      <a 
        href={`https://wa.me/${companyInfo.whatsapp.replace('+', '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 bg-blue-600 text-white border-t border-blue-600 p-4 flex items-center justify-center gap-2 font-bold hover:bg-blue-700 transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="font-arabic">واتساب</span>
      </a>
    </div>
  );
}
