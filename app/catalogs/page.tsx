import { catalogs } from "@/lib/data";
import { FileText, Eye, Download, Lock } from "lucide-react";

export default function CatalogsPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
           <h1 className="text-4xl font-extrabold text-blue-900 mb-4">Technical Catalogs</h1>
           <p className="text-gray-500 text-lg">Browse technical specifications and data sheets for our bearing products.</p>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-12 flex items-start gap-3 max-w-2xl mx-auto">
          <div className="bg-blue-100 p-2 rounded-full text-blue-600 mt-1">
             <Lock className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-blue-900 text-sm">View Only Access</h3>
            <p className="text-blue-800 text-sm">Catalogs are available for online viewing. Downloading is disabled for copyright protection.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {catalogs.map((catalog, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col justify-between group">
              <div className="mb-8">
                <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
                  <FileText className="w-8 h-8 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{catalog.name}</h3>
                <p className="text-sm text-gray-400">PDF Document</p>
              </div>
              
              <button className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group-hover:shadow-lg">
                <Eye className="w-5 h-5" />
                <span>View Catalog</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
