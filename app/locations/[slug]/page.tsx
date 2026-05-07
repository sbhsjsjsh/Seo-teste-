import { properties } from '@/lib/data';
import PropertyCard from '@/components/PropertyCard';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

function formatLocationName(slug: string) {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const locationName = formatLocationName(resolvedParams.slug);
  
  return {
    title: `Property for Sale in ${locationName}, Patna | Sakir Real Estate Patna`,
    description: `Looking for flats, houses, or plots in ${locationName}, Patna? Browse 100% verified real estate listings with Sakir Real Estate Patna.`,
    keywords: [`Properties in ${locationName}`, `Flats in ${locationName}`, `Real estate agent ${locationName} Patna`, `Buy house ${locationName}`]
  };
}

export default async function LocationPage({ params }: Props) {
  const resolvedParams = await params;
  const locationName = formatLocationName(resolvedParams.slug);

  // Simple filter for mock data - in reality this would query a database
  const locationProperties = properties.filter(p => 
    p.location.toLowerCase().includes(locationName.toLowerCase())
  );

  return (
    <div className="bg-slate-50 py-12 lg:py-16 flex-1">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">
            Real Estate in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">{locationName}</span>
          </h1>
          <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-orange-400 mb-6 rounded-full"></div>
          <p className="text-lg text-slate-600 max-w-3xl">
            Explore the best residential and commercial properties available for sale in {locationName}, Patna. 
            Sakir Real Estate Patna provides verified listings with detailed information to help you make the right choice.
          </p>
        </div>

        {locationProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locationProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">No properties found</h2>
            <p className="text-slate-500 mb-6">We currently don&apos;t have active listings in {locationName}.</p>
            <a href="/contact" className="bg-blue-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-800 transition inline-block">
              Contact our Agents
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
