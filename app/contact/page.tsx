import { companyInfo } from "@/lib/data";
import { Phone, MapPin, MessageCircle, Clock, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
           <h1 className="text-4xl font-extrabold text-blue-900 mb-4">Contact Us</h1>
           <p className="text-gray-500 text-lg">Get in touch with our team for quotes, technical support, or general inquiries.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
             {/* Address */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
               <div className="bg-blue-100 p-3 rounded-full text-blue-600 shrink-0">
                 <MapPin className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="font-bold text-gray-900 mb-1">Headquarters</h3>
                 <p className="text-gray-600 text-sm leading-relaxed">{companyInfo.address}</p>
                 <h3 className="font-bold text-gray-900 mt-4 mb-1">Showroom</h3>
                 <p className="text-gray-600 text-sm leading-relaxed">{companyInfo.showroomAddress}</p>
               </div>
             </div>

             {/* Phone */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
               <div className="bg-green-100 p-3 rounded-full text-green-600 shrink-0">
                 <Phone className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="font-bold text-gray-900 mb-1">Phone Numbers</h3>
                 <div className="space-y-1">
                    {companyInfo.phones.map((phone, i) => (
                      <a key={i} href={`tel:${phone}`} className="block text-gray-600 hover:text-blue-600 transition-colors font-medium">
                        {phone}
                      </a>
                    ))}
                 </div>
               </div>
             </div>

             {/* WhatsApp */}
             <a 
               href={`https://wa.me/${companyInfo.whatsapp.replace('+', '')}`}
               target="_blank"
               rel="noopener noreferrer"
               className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow group"
             >
               <div className="bg-green-500 p-3 rounded-full text-white shrink-0 group-hover:scale-110 transition-transform">
                 <MessageCircle className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="font-bold text-gray-900 mb-1">WhatsApp Support</h3>
                 <p className="text-gray-600 group-hover:text-green-600 transition-colors font-medium">{companyInfo.whatsapp}</p>
                 <p className="text-xs text-gray-400 mt-1">Chat with us directly</p>
               </div>
             </a>
             
             {/* Hours */}
             <div className="bg-blue-900 text-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-blue-300" />
                  <h3 className="text-xl font-bold">Business Hours</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-blue-800 pb-2">
                    <span className="text-blue-200">Sat - Thu</span>
                    <span className="font-bold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between text-blue-400">
                    <span>Friday</span>
                    <span>Closed</span>
                  </div>
                </div>
             </div>
          </div>

          {/* Map Section */}
          <div className="lg:col-span-2 bg-gray-200 rounded-3xl min-h-[500px] overflow-hidden relative shadow-inner">
             <div className="absolute inset-0 bg-gray-300 animate-pulse"></div>
             <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 z-10">
               <div className="bg-white p-6 rounded-full shadow-lg mb-4">
                 <MapPin className="w-8 h-8 text-blue-600" />
               </div>
               <span className="text-xl font-bold text-gray-600">Interactive Map Loading...</span>
               <span className="text-sm mt-2 text-gray-500">(Placeholder for Google Maps Embed)</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
