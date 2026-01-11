import Link from "next/link";
import { companyInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-24 lg:pb-16 text-gray-600">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="block mb-6">
            <span className="text-2xl font-extrabold text-blue-900 tracking-tight">Multi Gates</span>
          </Link>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">
            Your trusted partner for premium bearings and industrial solutions in Egypt. We supply top global brands to power your business.
          </p>
        </div>
        
        <div>
          <h3 className="font-bold text-gray-900 mb-6">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/products" className="hover:text-blue-600 transition-colors">Products Hub</Link></li>
            <li><Link href="/catalogs" className="hover:text-blue-600 transition-colors">Catalogs</Link></li>
            <li><Link href="/certificates" className="hover:text-blue-600 transition-colors">Certificates</Link></li>
            <li><Link href="/bearing-finder" className="hover:text-blue-600 transition-colors">Bearing Finder</Link></li>
            <li><Link href="/contact" className="hover:text-blue-600 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
           <h3 className="font-bold text-gray-900 mb-6">Products</h3>
           <ul className="space-y-3 text-sm">
            <li><Link href="/products/brands/ntn" className="hover:text-blue-600 transition-colors">NTN Bearings</Link></li>
            <li><Link href="/products/brands/timken" className="hover:text-blue-600 transition-colors">TIMKEN Bearings</Link></li>
            <li><Link href="/products/rolling-elements/balls" className="hover:text-blue-600 transition-colors">Rolling Elements</Link></li>
            <li><Link href="/products/accessories/sleeves" className="hover:text-blue-600 transition-colors">Accessories</Link></li>
           </ul>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-6">Contact Info</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <span className="font-semibold text-gray-700">HQ:</span>
              <span>{companyInfo.address}</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-gray-700">Showroom:</span>
              <span>{companyInfo.showroomAddress}</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="font-semibold text-gray-700">Phone:</span>
              <span>{companyInfo.phones.join(" / ")}</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-gray-700">WhatsApp:</span>
              <span>{companyInfo.whatsapp}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-100 mt-16 pt-8 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} Multi Gates. All rights reserved.</p>
      </div>
    </footer>
  );
}
