import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Real Estate Blog | Property Tips & News in Patna',
  description: 'Read the latest news, tips, and insights about the real estate market in Patna, Bihar. Learn how to buy, sell, or invest in properties.',
};

const blogPosts = [
  {
    slug: 'top-10-locations-to-buy-flats-in-patna',
    title: 'Top 10 Locations to Buy Flats in Patna in 2026',
    excerpt: 'Discover the most promising neighborhoods in Patna for real estate investment, from Boring Road and Kankarbagh to the fast-growing areas of Danapur and Bihta.',
    date: 'May 5, 2026',
  },
  {
    slug: 'how-to-check-rera-registration-in-bihar',
    title: 'How to Check RERA Registration in Bihar Before Buying Property',
    excerpt: 'A comprehensive guide on verifying the RERA status of builders and projects in Patna to ensure your investment is safe and legally compliant.',
    date: 'April 20, 2026',
  },
  {
    slug: 'benefits-of-investing-in-commercial-property-in-patna',
    title: 'Benefits of Investing in Commercial Property in Patna',
    excerpt: 'With the city expanding rapidly, commercial real estate in Patna is booming. Learn why investing in shops and office spaces is a great idea.',
    date: 'April 10, 2026',
  }
];

export default function BlogIndexPage() {
  return (
    <div className="bg-slate-50 py-12 lg:py-20 flex-1">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600 mb-4 pb-1">Real Estate Insights</h1>
          <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-orange-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stay updated with the latest trends, guides, and tips for buying and selling property in Patna.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogPosts.map(post => (
            <div key={post.slug} className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-sm text-orange-600 font-bold mb-3">{post.date}</p>
                <h2 className="text-xl font-bold text-slate-800 mb-3 leading-tight">
                  <Link href={`/blog/${post.slug}`} className="hover:text-blue-700 transition">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-slate-600 mb-6 text-sm flex-1">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="text-blue-700 font-bold hover:text-blue-900 transition flex items-center gap-1 mt-auto">
                  Read Full Article <span className="text-lg">&rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
