"use client";

import { useState } from "react";
import { Search, Phone, MessageCircle, Info } from "lucide-react";
import { companyInfo } from "@/lib/data";

export default function BearingFinderPage() {
  const [formData, setFormData] = useState({
    type: "",
    innerDiameter: "",
    outerDiameter: "",
    width: "",
  });
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResult(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
           <h1 className="text-4xl font-extrabold text-blue-900 mb-4">Bearing Finder</h1>
           <p className="text-gray-500 text-lg">Search for bearings by dimensions and type to find the exact part number.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Search Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-8 text-gray-900 flex items-center gap-2">
              <Search className="w-6 h-6 text-blue-600" /> Enter Dimensions
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Bearing Type</label>
                <select 
                  className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  required
                >
                  <option value="">Select Type...</option>
                  <option value="deep-groove">Deep Groove Ball Bearings</option>
                  <option value="tapered">Tapered Roller Bearings</option>
                  <option value="cylindrical">Cylindrical Roller Bearings</option>
                  <option value="spherical">Spherical Roller Bearings</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">ID (d)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="mm"
                      value={formData.innerDiameter}
                      onChange={(e) => setFormData({...formData, innerDiameter: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">OD (D)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="mm"
                      value={formData.outerDiameter}
                      onChange={(e) => setFormData({...formData, outerDiameter: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Width (B)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="mm"
                      value={formData.width}
                      onChange={(e) => setFormData({...formData, width: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 mt-4"
              >
                <Search className="w-5 h-5" />
                <span>Search Database</span>
              </button>
            </form>
          </div>

          {/* Results Area */}
          <div className="bg-gray-100 p-8 md:p-10 rounded-3xl border border-gray-200 flex flex-col items-center justify-center text-center min-h-[400px] relative overflow-hidden">
            {showResult ? (
              <div className="space-y-8 animate-in fade-in zoom-in duration-300 relative z-10 w-full">
                 <div className="bg-amber-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto text-amber-600 mb-4">
                   <Info className="w-10 h-10" />
                 </div>
                 <div>
                   <h3 className="text-2xl font-bold text-gray-900 mb-2">Calculation Database Required</h3>
                   <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
                     To provide exact bearing numbers, we need to connect to the manufacturer's calculation database. Please contact our technical team for assistance.
                   </p>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-4">
                    <a 
                      href={`https://wa.me/${companyInfo.whatsapp.replace('+', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>WhatsApp Support</span>
                    </a>
                    <a 
                      href={`tel:${companyInfo.phones[0]}`}
                      className="bg-white text-gray-800 border border-gray-200 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Call Now</span>
                    </a>
                 </div>
              </div>
            ) : (
              <div className="text-gray-400 relative z-10">
                <Search className="w-24 h-24 mx-auto mb-6 opacity-20" />
                <h3 className="text-xl font-bold text-gray-500 mb-2">No Search Results Yet</h3>
                <p>Enter bearing dimensions to see compatible parts.</p>
              </div>
            )}
            
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pattern-grid-lg pointer-events-none"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
