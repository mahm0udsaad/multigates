import { certificates } from "@/lib/data";
import CertificateCard from "@/components/CertificateCard";

export default function CertificatesPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
           <h1 className="text-4xl font-extrabold text-blue-900 mb-4">Authorized Distributor Certificates</h1>
           <p className="text-gray-500 text-lg">We are an authorized distributor for major global bearing manufacturers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <CertificateCard key={index} certName={cert} />
          ))}
        </div>
      </div>
    </div>
  );
}
