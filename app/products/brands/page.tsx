import Link from "next/link";
import { brands } from "@/lib/data";

export default function BrandsPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-blue-900 mb-8">Our Brands</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {brands.map((brand) => (
            <Link 
              key={brand.slug}
              href={`/products/brands/${brand.slug}`}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 text-center flex items-center justify-center aspect-[3/2] group"
            >
              <span className="text-2xl font-black text-gray-500 group-hover:text-blue-600 transition-colors">{brand.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
