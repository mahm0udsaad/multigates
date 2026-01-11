import Link from "next/link";
import { companyInfo } from "@/lib/data";
import { CheckCircle2, Globe, Users, TrendingUp } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-blue-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-grid-lg"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">About Multi Gates</h1>
          <p className="text-xl md:text-2xl text-blue-200 max-w-2xl mx-auto leading-relaxed">
            Driving Egyptian industry forward with premium bearing solutions and unwavering commitment to quality.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
           <div className="space-y-6">
             <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
               Your Trusted Partner in <br /> <span className="text-blue-600">Industrial Excellence</span>
             </h2>
             <p className="text-gray-600 text-lg leading-relaxed">
               Multi Gates is a leading importer and supplier of bearings and industrial spare parts in Egypt. We are dedicated to providing the highest quality products from global top-tier manufacturers to our clients across various industrial sectors.
             </p>
             <p className="text-gray-600 text-lg leading-relaxed">
               With years of experience in the Egyptian market, we understand the critical role that reliability plays in your operations. That's why we only stock genuine parts and offer expert technical support.
             </p>
           </div>
           <div className="bg-gray-100 rounded-3xl h-[400px] relative overflow-hidden shadow-xl">
              {/* Placeholder for About Image */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-gray-200 flex items-center justify-center">
                 <span className="text-gray-400 font-bold text-xl">Office / Warehouse Image</span>
              </div>
           </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
           <div className="bg-blue-50 p-10 rounded-3xl border border-blue-100">
             <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-blue-600">
               <Globe className="w-6 h-6" />
             </div>
             <h3 className="font-bold text-2xl text-blue-900 mb-4">Our Vision</h3>
             <p className="text-gray-700 text-lg leading-relaxed">
               To be the premier partner for the Egyptian industry, delivering integrated solutions and high-quality products that enhance operational efficiency and sustainability.
             </p>
           </div>
           <div className="bg-green-50 p-10 rounded-3xl border border-green-100">
             <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-green-600">
               <TrendingUp className="w-6 h-6" />
             </div>
             <h3 className="font-bold text-2xl text-green-900 mb-4">Our Mission</h3>
             <p className="text-gray-700 text-lg leading-relaxed">
               To provide a comprehensive range of bearings at competitive prices, ensuring quality, swift delivery, and exceptional technical support for our valued clients.
             </p>
           </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-20">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Why Choose Multi Gates?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               "Authorized distributors for top global brands.",
               "Extensive market experience in Egypt.",
               "Specialized technical support team.",
               "Comprehensive coverage for all industries.",
               "Exceptional customer service & fast delivery."
             ].map((item, i) => (
               <div key={i} className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                 <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
                 <p className="text-gray-700 font-medium text-lg">{item}</p>
               </div>
             ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gray-900 rounded-3xl p-12 md:p-20 text-center text-white relative overflow-hidden">
           <div className="absolute inset-0 opacity-20 pattern-grid-lg"></div>
           <div className="relative z-10">
             <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Ready to optimize your operations?</h2>
             <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
               Contact us today for a quote or technical consultation.
             </p>
             <Link 
               href="/contact" 
               className="inline-flex bg-blue-600 text-white px-10 py-4 rounded-full font-bold hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-900/50"
             >
               Get in Touch
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
