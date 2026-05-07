import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Local Real Estate Agents in Patna',
  description: 'Get in touch with Sakir Real Estate Patna for buying or selling property. Best property dealer in Patna, Bihar.',
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50 py-12 lg:py-20 flex-1">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600 mb-4 pb-1">Get in Touch with Experts</h1>
          <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-orange-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have questions about buying a property in Patna? Our dedicated team of real estate agents at Sakir Real Estate Patna is ready to assist you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded flex items-center justify-center mb-4 border border-blue-100">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-2">Call Us</h3>
            <p className="text-slate-500 mb-2 text-sm">Mon-Sat, 9am to 6pm</p>
            <a href="tel:+919876543210" className="text-blue-700 font-bold hover:underline">+91 98765 43210</a>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded flex items-center justify-center mb-4 border border-blue-100">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-2">Visit Office</h3>
            <p className="text-slate-600 text-sm">
              Frazer Road, Dak Bunglow Chauraha<br />
              Patna, Bihar 800001
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded flex items-center justify-center mb-4 border border-blue-100">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-2">Email</h3>
            <p className="text-slate-500 mb-2 text-sm">Send us your query anytime</p>
            <a href="mailto:info@sakirrealestate.com" className="text-blue-700 font-bold hover:underline">info@sakirrealestate.com</a>
          </div>
        </div>

        {/* Google Maps Integration */}
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden mb-12 h-96">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115132.861072978!2d85.0560737408799!3d25.60817557022064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5844f0bb6903%3A0x57ad3ecdabe25e66!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Sakir Real Estate Patna Location on Google Maps"
          ></iframe>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
          <div className="p-8 md:p-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Drop us a message</h2>
            <div className="h-1 w-12 bg-orange-600 mb-6"></div>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-slate-50" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-slate-50" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Email <span className="text-slate-400 font-normal">(Optional)</span></label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-slate-50" />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number *</label>
                <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-slate-50" required />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">What are you looking for?</label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-slate-50">
                  <option>Select an option</option>
                  <option>Buy a Flat/Apartment</option>
                  <option>Buy an Independent House</option>
                  <option>Buy a Plot/Land</option>
                  <option>Commercial Property</option>
                  <option>Other Query</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none bg-slate-50"></textarea>
              </div>
              
              <button type="button" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-lg transition text-lg shadow-sm">
                Submit Lead
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
