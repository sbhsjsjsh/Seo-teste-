export interface Property {
  id: string;
  title: string;
  slug: string;
  type: 'Flat' | 'House' | 'Plot' | 'Commercial';
  price: string;
  location: string;
  bedrooms?: number;
  bathrooms?: number;
  area: string;
  description: string;
  imageUrl: string;
  features: string[];
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Luxury 3 BHK Flat in Boring Road",
    slug: "luxury-3-bhk-flat-boring-road-patna",
    type: "Flat",
    price: "₹1.2 Cr",
    location: "Boring Road, Patna",
    bedrooms: 3,
    bathrooms: 3,
    area: "1850 Sq.Ft.",
    description: "Premium 3 BHK apartment located in the prime area of Boring Road, Patna. Unmatched connectivity, modern amenities, and sophisticated design.",
    imageUrl: "https://picsum.photos/seed/patna-real-estate-1/800/600",
    features: ["24/7 Security", "Modular Kitchen", "Gymnasium", "Lift"]
  },
  {
    id: "2",
    title: "Affordable 2 BHK in Danapur",
    slug: "affordable-2-bhk-flat-danapur-patna",
    type: "Flat",
    price: "₹45 Lacs",
    location: "Danapur, Patna",
    bedrooms: 2,
    bathrooms: 2,
    area: "1100 Sq.Ft.",
    description: "Ready to move 2 BHK flat near Danapur Cantonment. Perfect for small families looking for affordable housing options in a developing area.",
    imageUrl: "https://picsum.photos/seed/patna-real-estate-2/800/600",
    features: ["Car Parking", "Park Facing", "High-speed Internet", "Power Backup"]
  },
  {
    id: "3",
    title: "Commercial Plot in Bihta",
    slug: "commercial-plot-for-sale-bihta-patna",
    type: "Plot",
    price: "₹2.5 Cr",
    location: "Bihta, Patna",
    area: "5000 Sq.Ft.",
    description: "Tremendous investment opportunity in Bihta. Excellent for IT parks or warehouses due to upcoming infrastructure projects and the new airport.",
    imageUrl: "https://picsum.photos/seed/patna-real-estate-3/800/600",
    features: ["Main Road Facing", "Clear Title", "Industrial Zone", "Corner Plot"]
  },
  {
    id: "4",
    title: "Premium Villa in Patliputra Colony",
    slug: "premium-villa-patliputra-colony-patna",
    type: "House",
    price: "₹3.8 Cr",
    location: "Patliputra Colony, Patna",
    bedrooms: 5,
    bathrooms: 4,
    area: "3200 Sq.Ft.",
    description: "Spacious and elegant independent villa in the highly posh neighborhood of Patliputra Colony. Features a private garden and modern interiors.",
    imageUrl: "https://picsum.photos/seed/patna-real-estate-4/800/600",
    features: ["Private Garden", "Servant Room", "Vastu Compliant", "Gated Community"]
  },
  {
    id: "5",
    title: "Newly Built 3 BHK near Bailey Road",
    slug: "newly-built-3-bhk-bailey-road-patna",
    type: "Flat",
    price: "₹85 Lacs",
    location: "Bailey Road, Patna",
    bedrooms: 3,
    bathrooms: 2,
    area: "1550 Sq.Ft.",
    description: "Well lit and ventilated newly constructed flat located just off Bailey road for incredible access to commercial hubs and top schools.",
    imageUrl: "https://picsum.photos/seed/patna-real-estate-5/800/600",
    features: ["Swimming Pool", "Club House", "Kids Play Area", "CCTV"]
  },
  {
    id: "6",
    title: "Semi-Furnished Independent House Kankarbagh",
    slug: "independent-house-kankarbagh-patna",
    type: "House",
    price: "₹1.9 Cr",
    location: "Kankarbagh, Patna",
    bedrooms: 4,
    bathrooms: 3,
    area: "2100 Sq.Ft.",
    description: "A well-maintained semi-furnished property situated in the heart of Kankarbagh with immediate access to hospitals and super markets.",
    imageUrl: "https://picsum.photos/seed/patna-real-estate-6/800/600",
    features: ["Terrace", "Corner Property", "Visitor Parking", "Water Storage"]
  }
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find(p => p.slug === slug);
}
