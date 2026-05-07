import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Building, Home, ArrowRight } from "lucide-react";
import { properties } from "@/lib/data";
import PropertyCard from "@/components/PropertyCard";

export default function HomePage() {
  // SEO Schema Markup (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Sakir Real Estate Patna",
    "description": "Sakir Real Estate Patna is the top real estate agent and property dealer in Patna offering premium flats, plots, and commercial properties.",
    "image": "https://picsum.photos/seed/patna-real-estate/1200/630",
    "@id": "https://sakirrealestate.com",
    "url": "https://sakirrealestate.com",
    "telephone": "+919876543210",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Frazer Road, Dak Bunglow Chauraha",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "800001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.611,
      "longitude": 85.144
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  const featuredProperties = properties.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero Section */}
      <section className="relative h-[500px] shrink-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col items-center justify-center text-white px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="relative z-10 w-full max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-50 via-white to-orange-100 drop-shadow-sm pb-1">
            Sakir Real Estate Patna
          </h1>
          <p className="text-lg md:text-2xl text-blue-100/90 max-w-3xl mx-auto mb-10 font-medium">
            Welcome to Sakir Real Estate Patna. Find premium flats, plots, and commercial properties with Patna&apos;s most trusted property dealer and real estate agent.
          </p>
          
          <div className="bg-white/95 backdrop-blur border border-white/20 p-2 rounded-xl shadow-2xl flex flex-col sm:flex-row gap-2 max-w-3xl mx-auto text-slate-800">
            <select className="flex-1 bg-slate-50/50 border-none rounded p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium">
              <option value="">Select Location</option>
              <option value="boring-road">Boring Road</option>
              <option value="danapur">Danapur</option>
              <option value="kankarbagh">Kankarbagh</option>
            </select>
            <select className="flex-1 bg-slate-50/50 border-none rounded p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium">
              <option value="">Property Type</option>
              <option value="2-bhk">2 BHK Flat</option>
              <option value="3-bhk">3 BHK Flat</option>
              <option value="plot">Plot / Land</option>
            </select>
            <Link 
              href="/properties" 
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              Search
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600">Top Properties in Patna</h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-orange-400 mt-2 rounded-full"></div>
            </div>
            <Link href="/properties" className="text-blue-700 font-bold hover:text-blue-900 transition flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Invest in Patna SEO Content Block */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row gap-12 text-slate-800">
            <div className="flex-1">
              <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600 mb-2">Why Choose Sakir Real Estate Patna?</h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-orange-400 mb-6 rounded-full"></div>
              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>
                  At <strong>Sakir Real Estate Patna</strong>, we understand that Patna, the capital of Bihar, is undergoing rapid and transformative infrastructure development. With the upcoming <strong>Patna Metro</strong>, the new Greenfield International Airport at Bihta, and expanded highways connecting Northern and Southern Bihar, real estate demand is at an all-time high.
                </p>
                <p>
                  Whether you are looking to buy a flat for your family in established neighborhoods like <strong>Boring Road or Kankarbagh</strong>, or seeking high-yield investment options like plots in growing corridors like <strong>Saguna More, Danapur, and Bihta</strong>, the Patna property market offers excellent appreciation potential when you partner with a trusted real estate agent in Patna like us.
                </p>
              </div>
            </div>
            <div className="flex-1 border-t md:border-t-0 md:border-l border-slate-200 pt-8 md:pt-0 md:pl-12">
              <h3 className="font-bold text-xl text-slate-800 mb-6">How we help you buy property</h3>
              <ul className="space-y-5 text-sm text-slate-600">
                <li className="flex items-start gap-4">
                  <div className="mt-0.5 bg-blue-50 text-blue-700 p-2 rounded border border-blue-100"><Building className="w-4 h-4" /></div>
                  <span><strong className="text-slate-900 block pb-0.5">100% Verified Properties</strong> We check RERA registration, land titles, and builder reputation before listing.</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-0.5 bg-blue-50 text-blue-700 p-2 rounded border border-blue-100"><Home className="w-4 h-4" /></div>
                  <span><strong className="text-slate-900 block pb-0.5">Zero Brokerage Options</strong> Find direct-from-builder new construction flats and plots without paying massive commissions.</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-0.5 bg-blue-50 text-blue-700 p-2 rounded border border-blue-100"><MapPin className="w-4 h-4" /></div>
                  <span><strong className="text-slate-900 block pb-0.5">Local Expertise</strong> Deep knowledge of Patna&apos;s neighborhoods to help you find a safe and well-connected home.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content Block */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-8 max-w-4xl text-center">
          <h2 className="text-2xl font-extrabold text-slate-800 mb-4 tracking-tight">Sakir Real Estate Patna: Your Trusted Property Dealer</h2>
          <p className="text-slate-600 leading-relaxed text-sm md:text-base">
            As the most reliable <strong>property dealer and real estate agent in Patna</strong>, <strong>Sakir Real Estate Patna</strong> specializes in helping buyers and investors find the perfect property. Whether you are searching for a new 2 BHK or 3 BHK <strong>flat in Patna</strong>, a spacious independent house, or a commercial plot in prime locations like Boring Road, Kankarbagh, Bailey Road, and Danapur, our expert team provides 100% verified listings. Navigating the <strong>Patna real estate</strong> market can be complex, but with Sakir Real Estate Patna&apos;s zero-brokerage direct-from-builder options and deep local expertise, securing your dream home or next big investment is easier and safer than ever. Choose Sakir Real Estate Patna today!
          </p>
        </div>
      </section>
    </>
  );
}
