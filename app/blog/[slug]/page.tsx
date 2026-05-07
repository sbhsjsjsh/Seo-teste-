import { Metadata } from 'next';
import Link from 'next/link';

type Props = {
  params: Promise<{ slug: string }>;
};

// Simplified mock content for SEO demonstration
const getPostData = (slug: string) => {
  return {
    title: slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    content: `This is a comprehensive guide about ${slug.replace(/-/g, ' ')}. When looking for properties in Patna, it is essential to consider factors like location, budget, builder reputation, and local amenities. Sakir Real Estate Patna provides expert consultation to help you make the best property investment decisions in Patna. Contact our agents for personalized property recommendations.`
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getPostData(resolvedParams.slug);
  
  return {
    title: `${post.title} | Sakir Real Estate Patna Blog`,
    description: `Read about ${post.title} on Sakir Real Estate Patna Blog. Your trusted property dealer in Patna.`,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = getPostData(resolvedParams.slug);

  return (
    <article className="bg-white py-12 lg:py-20 flex-1">
      <div className="container mx-auto px-4 sm:px-8 max-w-3xl">
        <Link href="/blog" className="text-blue-700 font-bold hover:underline mb-8 inline-block">&larr; Back to Blog</Link>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
          {post.title}
        </h1>
        <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-orange-400 mb-8 rounded-full"></div>
        <div className="prose prose-lg prose-slate text-slate-700 max-w-none">
          <p className="text-lg leading-relaxed">{post.content}</p>
          <p className="mt-8">
            <strong>Ready to find your dream property?</strong> Contact Sakir Real Estate Patna today for zero-brokerage 
            property deals directly from trusted builders in Patna.
          </p>
        </div>
      </div>
    </article>
  );
}
