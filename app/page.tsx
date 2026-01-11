import Link from "next/link";
import { brands, productCategories } from "@/lib/data";
import Image from "next/image";
import { ArrowRight, Search, ShieldCheck, Globe } from "lucide-react";

export default function Home() {
  const heroImage = productCategories.find(c => c.slug === "spherical-roller-bearings")?.image || "/globe.svg";

  return (
    <div className="pb-12 bg-white">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center bg-slate-900 overflow-hidden">
         {/* Abstract background shapes */}
         <div className="absolute inset-0 z-0 opacity-20">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2"></div>
         </div>
         
         <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-bottom-10 fade-in duration-700">
               <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
                 Premium <span className="text-blue-400">Bearings</span> <br/>
                 for Industry.
               </h1>
               <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
                 Multi Gates is your trusted partner for high-performance bearings and industrial solutions in Egypt. We supply the world's top brands.
               </p>
               <div className="flex flex-col sm:flex-row gap-4">
                 <Link 
                   href="/products" 
                   className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2"
                 >
                   Explore Products
                   <ArrowRight className="w-5 h-5" />
                 </Link>
                 <Link 
                   href="/bearing-finder" 
                   className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                 >
                   Find a Bearing
                   <Search className="w-5 h-5" />
                 </Link>
               </div>
            </div>
            
            <div className="hidden lg:block relative h-[600px] animate-in slide-in-from-right-10 fade-in duration-1000 delay-200">
                {/* Hero Image / Composition */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-3xl"></div>
                {heroImage && (
                  <Image 
                    src={heroImage} 
                    alt="Industrial Bearing" 
                    fill 
                    className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                    priority
                  />
                )}
            </div>
         </div>
      </section>

      {/* Stats / Trust Banner */}
      <section className="bg-gray-50 border-y border-gray-100 py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="flex items-center gap-4 p-4">
             <div className="bg-blue-100 p-3 rounded-full text-blue-600">
               <Globe className="w-8 h-8" />
             </div>
             <div>
               <h3 className="font-bold text-lg text-gray-900">Global Brands</h3>
               <p className="text-gray-500 text-sm">Authorized distributor for top manufacturers.</p>
             </div>
           </div>
           <div className="flex items-center gap-4 p-4">
             <div className="bg-green-100 p-3 rounded-full text-green-600">
               <ShieldCheck className="w-8 h-8" />
             </div>
             <div>
               <h3 className="font-bold text-lg text-gray-900">Genuine Parts</h3>
               <p className="text-gray-500 text-sm">100% authentic products with certificates.</p>
             </div>
           </div>
           <div className="flex items-center gap-4 p-4">
             <div className="bg-purple-100 p-3 rounded-full text-purple-600">
               <Search className="w-8 h-8" />
             </div>
             <div>
               <h3 className="font-bold text-lg text-gray-900">Expert Support</h3>
               <p className="text-gray-500 text-sm">Technical consultation and bearing finder.</p>
             </div>
           </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our Partners</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">We collaborate with the world&apos;s leading bearing manufacturers to bring you the best quality.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {brands.map((brand) => (
            <Link 
              key={brand.slug}
              href={`/products/brands/${brand.slug}`}
              className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 flex items-center justify-center aspect-[3/2]"
            >
              <span className="text-2xl font-black text-gray-400 group-hover:text-blue-600 transition-colors">{brand.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="container mx-auto px-4 py-20 border-t border-gray-100">
         <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Product Categories</h2>
              <p className="text-gray-500">Explore our comprehensive range of industrial bearings.</p>
            </div>
            <Link href="/products" className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {productCategories.slice(0, 8).map((cat) => (
               <Link 
                 key={cat.slug}
                 href={`/products/brands/ntn/${cat.slug}`} // Example link
                 className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
               >
                 <div className="aspect-square relative bg-gray-50 p-8 group-hover:bg-blue-50/50 transition-colors">
                    {cat.image ? (
                      <Image 
                        src={cat.image} 
                        alt={cat.name_en} 
                        fill 
                        className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-300">No Image</div>
                    )}
                 </div>
                 <div className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors mb-2">{cat.name_en}</h3>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">{cat.name_ar}</p>
                 </div>
               </Link>
            ))}
         </div>
         
         <div className="mt-12 text-center md:hidden">
            <Link href="/products" className="inline-flex items-center gap-2 text-blue-600 font-bold">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
         </div>
      </section>
    </div>
  );
}
