import Link from 'next/link';
import { Home, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 shrink-0">
      <div className="container mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-700 rounded flex items-center justify-center text-white font-bold text-xl">S</div>
              <span className="text-xl font-bold tracking-tight text-blue-900">Sakir Real <span className="text-orange-600">Estate</span> Patna</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Sakir Real Estate Patna is the leading real estate platform helping you find top-rated flats, houses, and commercial property across Patna, Bihar.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-blue-900 mb-4 underline decoration-orange-500 underline-offset-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/" className="hover:text-blue-700 transition">Home</Link></li>
              <li><Link href="/properties" className="hover:text-blue-700 transition">Buy Property</Link></li>
              <li><Link href="/blog" className="hover:text-blue-700 transition">Real Estate Blog</Link></li>
              <li><Link href="/contact" className="hover:text-blue-700 transition">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-blue-900 mb-4">Top Locations</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/locations/boring-road" className="hover:text-blue-700 transition">Boring Road</Link></li>
              <li><Link href="/locations/kankarbagh" className="hover:text-blue-700 transition">Kankarbagh</Link></li>
              <li><Link href="/locations/bailey-road" className="hover:text-blue-700 transition">Bailey Road</Link></li>
              <li><Link href="/locations/danapur" className="hover:text-blue-700 transition">Danapur</Link></li>
              <li><Link href="/locations/bihta" className="hover:text-blue-700 transition">Bihta</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-blue-900 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>Frazer Road, Dak Bunglow Chauraha, Patna, Bihar 800001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <span>info@sakirrealestate.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Sakir Real Estate Patna. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-slate-600 transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-600 transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
