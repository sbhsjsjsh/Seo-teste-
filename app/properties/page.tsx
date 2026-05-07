import { properties } from '@/lib/data';
import PropertyCard from '@/components/PropertyCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Properties - Flats & Houses in Patna',
  description: 'Browse our extensive list of properties for sale in Patna. Find affordable flats, luxury apartments, independent houses and commercial plots.',
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams;
  // In a real app we'd filter based on params here:
  
  return (
    <div className="py-12 px-4 sm:px-8 min-h-[80vh]">
      <div className="container mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600 mb-2 pb-1">Properties for Sale in Patna</h1>
          <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-orange-400 mb-4 rounded-full"></div>
          <p className="text-slate-600 font-medium">Showing all verified flats, houses, and plots managed by your local real estate agent.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
}
