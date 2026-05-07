import Link from 'next/link';
import { Home, MapPin, Search, Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shrink-0">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-blue-700 rounded flex items-center justify-center text-white font-bold text-xl transition-colors group-hover:bg-blue-800">
                S
              </div>
              <span className="text-xl font-bold tracking-tight text-blue-900 hidden sm:inline-block">
                Sakir Real <span className="text-orange-600">Estate</span> Patna
              </span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <Link href="/" className="hover:text-blue-700 transition-colors">Home</Link>
            <Link href="/properties" className="hover:text-blue-700 transition-colors">Properties</Link>
            <Link href="/properties?type=Flat" className="hover:text-blue-700 transition-colors">Flats</Link>
            <Link href="/contact" className="hover:text-blue-700 transition-colors">Contact</Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <Link href="/contact" className="bg-blue-700 text-white px-5 py-2 rounded-md font-bold text-sm shadow-sm hover:bg-blue-800 transition-colors flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">Get Callback</span>
            </Link>
            {/* Mobile menu trigger could be added here */}
          </div>
        </div>
      </div>
    </header>
  );
}
