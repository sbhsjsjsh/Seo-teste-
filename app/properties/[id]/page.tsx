import { getPropertyBySlug, properties } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Bed, Bath, Square, MapPin, CheckCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const property = getPropertyBySlug(resolvedParams.id);
  
  if (!property) {
    return { title: 'Property Not Found' };
  }
  
  return {
    title: `${property.title} | Buy ${property.type} in Patna`,
    description: property.description,
    openGraph: {
      title: property.title,
      description: property.description,
      images: [property.imageUrl],
    }
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const property = getPropertyBySlug(resolvedParams.id);
  
  if (!property) {
    notFound();
  }

  // Schema for individual product/property
  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": property.title,
    "image": property.imageUrl,
    "description": property.description,
    "brand": {
      "@type": "Brand",
      "name": "Sakir Real Estate Patna"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": property.price.replace(/[^0-9]/g, ''), 
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-8 py-8">
          {/* Breadcrumbs */}
          <nav className="text-sm font-medium text-slate-500 mb-6">
            <ol className="flex items-center space-x-2">
              <li><Link href="/" className="hover:text-blue-700">Home</Link></li>
              <li><span>/</span></li>
              <li><Link href="/properties" className="hover:text-blue-700">Patna</Link></li>
              <li><span>/</span></li>
              <li className="text-slate-900 truncate">Buy {property.type} in {property.location.split(',')[0]}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Image Gallery Mock */}
              <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-xl overflow-hidden mb-6 bg-slate-200 shadow-md border border-slate-200">
                <Image
                  src={property.imageUrl}
                  alt={property.title}
                  fill
                  priority
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200 mb-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold px-3 py-1 rounded shadow-sm">For Sale</span>
                  <span className="bg-slate-100 border border-slate-200 text-slate-700 text-sm font-bold px-3 py-1 rounded">{property.type}</span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight leading-tight">{property.title}</h1>
                <div className="flex items-center text-slate-500 mb-6 text-lg font-medium">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                  {property.location}
                </div>
                <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500 mb-8">{property.price}</div>

                <div className="flex flex-wrap gap-6 py-6 border-y border-slate-200 bg-slate-50 rounded-lg px-6 mb-8">
                  {property.bedrooms && (
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white border border-slate-200 rounded-lg text-blue-700 shadow-sm"><Bed className="w-6 h-6" /></div>
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Bedrooms</p>
                        <p className="font-bold text-slate-800">{property.bedrooms}</p>
                      </div>
                    </div>
                  )}
                  {property.bathrooms && (
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white border border-slate-200 rounded-lg text-blue-700 shadow-sm"><Bath className="w-6 h-6" /></div>
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Bathrooms</p>
                        <p className="font-bold text-slate-800">{property.bathrooms}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-white border border-slate-200 rounded-lg text-blue-700 shadow-sm"><Square className="w-6 h-6" /></div>
                    <div>
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Super Area</p>
                      <p className="font-bold text-slate-800">{property.area}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-10">
                  <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600 mb-3 flex items-center gap-2">
                    Description
                  </h2>
                  <div className="h-1 w-16 bg-gradient-to-r from-orange-500 to-orange-400 mb-5 rounded-full"></div>
                  <div className="text-slate-600 leading-relaxed text-lg whitespace-pre-wrap">
                    {property.description}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600 mb-3">Amenities & Features</h2>
                  <div className="h-1 w-16 bg-gradient-to-r from-orange-500 to-orange-400 mb-5 rounded-full"></div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {property.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-slate-50 border border-slate-200 p-4 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-blue-700 flex-shrink-0" />
                        <span className="text-slate-800 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar / Lead Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-white border border-slate-200 rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-extrabold text-slate-800 mb-2">Interested in this property?</h3>
                <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-orange-400 mb-4 rounded-full"></div>
                <p className="text-sm text-slate-500 mb-6 font-medium">Contact our Patna real estate agents directly.</p>
                
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Your Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-slate-50" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-slate-50" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Email (Optional)</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-slate-50" placeholder="john@example.com" />
                  </div>
                  <button type="button" className="w-full bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all mt-4 shadow border border-blue-800/20">
                    Get Callback
                  </button>
                </form>
                
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <p className="text-sm text-center text-slate-500 mb-4 font-medium">Or reach us directly</p>
                  <div className="flex flex-col gap-3 text-sm">
                    <a href="tel:+919876543210" className="flex items-center justify-center gap-2 p-3 bg-slate-50 border border-slate-200 text-blue-700 rounded-lg hover:bg-slate-100 transition font-bold shadow-sm">
                      <Phone className="w-4 h-4" /> Call Now: +91 98765 43210
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
