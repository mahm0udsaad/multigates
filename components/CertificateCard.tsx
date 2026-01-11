"use client";

import { Award, Lock, ShieldCheck } from "lucide-react";

interface CertificateCardProps {
  certName: string;
}

export default function CertificateCard({ certName }: CertificateCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group">
      <div 
        className="relative aspect-[3/4] bg-gray-50 flex items-center justify-center p-8 select-none overflow-hidden" 
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Watermark Overlay */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none rotate-45 opacity-[0.03]">
          <span className="text-7xl font-black text-black whitespace-nowrap">Multi Gates Copy</span>
        </div>
        <div className="absolute inset-0 z-10 grid grid-cols-2 grid-rows-3 opacity-[0.02] pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center justify-center">
              <span className="text-xl font-bold text-black rotate-12">Multi Gates</span>
            </div>
          ))}
        </div>
        
        {/* Content Placeholder */}
        <div className="text-center relative z-0 w-full h-full border-4 border-double border-gray-200 p-8 flex flex-col items-center justify-center bg-white">
          <Award className="w-20 h-20 text-blue-900 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{certName}</h3>
          <div className="flex items-center gap-1 text-green-600 font-bold text-sm mb-8 bg-green-50 px-3 py-1 rounded-full">
            <ShieldCheck className="w-4 h-4" /> Authorized Distributor
          </div>
          
          <div className="mt-auto flex items-center justify-center gap-2 text-gray-400 text-xs font-medium uppercase tracking-widest">
            <Lock className="w-3 h-3" />
            <span>Protected Document</span>
          </div>
        </div>
      </div>
    </div>
  );
}
