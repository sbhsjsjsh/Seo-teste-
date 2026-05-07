import { Property } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Bed, Bath, Square } from 'lucide-react';

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col h-full transition-all hover:shadow-lg hover:-translate-y-1">
      <Link href={`/properties/${property.slug}`} className="block relative h-48 bg-slate-200 shrink-0 group">
        <Image
          src={property.imageUrl}
          alt={`${property.title} in ${property.location}, Patna`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] uppercase tracking-wide font-bold px-2 py-1 rounded shadow-sm">
          {property.type}
        </div>
      </Link>
      
      <div className="p-5 flex flex-col flex-1">
        <p className="text-orange-600 font-bold text-lg mb-1">{property.price}</p>
        <Link href={`/properties/${property.slug}`} className="group-hover:text-blue-700">
          <h3 className="font-bold text-slate-800 line-clamp-1 mb-1 transition-colors group-hover:text-blue-700">
            {property.title}
          </h3>
        </Link>
        <p className="text-slate-500 text-sm truncate mb-3">{property.location}</p>
        
        <div className="flex gap-4 mt-auto pt-2 text-slate-500 text-xs">
          <div className="flex items-center gap-1">
            <Square className="w-3 h-3" />
            <span>{property.area}</span>
          </div>
          {property.bedrooms && (
            <div className="flex items-center gap-1">
              <Bed className="w-3 h-3" />
              <span>{property.bedrooms} Beds</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-1">
              <Bath className="w-3 h-3" />
              <span>{property.bathrooms} Baths</span>
            </div>
          )}
        </div>
        
        <Link 
          href={`/properties/${property.slug}`}
          className="w-full mt-4 border border-blue-700 text-blue-700 py-1.5 rounded font-bold text-sm hover:bg-blue-50 transition-colors text-center block"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
