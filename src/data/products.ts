export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  vendor: string;
  vendorLocation: string;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  isAvailable: boolean;
  weight: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export interface Vendor {
  id: string;
  name: string;
  location: string;
  rating: number;
  speciality: string;
  image: string;
  story: string;
}

export const categories: Category[] = [
  { id: "fafda", name: "Fafda", icon: "🥙", image: "/src/assets/hero-fafda.jpg" },
  { id: "khakhra", name: "Khakhra", icon: "🫓", image: "/src/assets/khakhra.jpg" },
  { id: "sev-gathiya", name: "Sev / Gathiya", icon: "🍜", image: "/src/assets/sev-gathiya.jpg" },
  { id: "chivda", name: "Chivda", icon: "🥜", image: "/src/assets/chivda.jpg" },
  { id: "sweets", name: "Sweets", icon: "🍬", image: "/src/assets/sweets.jpg" },
  { id: "puri-mathiya", name: "Puri / Mathiya", icon: "🫓", image: "/src/assets/puri-mathiya.jpg" },
];

export const vendors: Vendor[] = [
  {
    id: "v1",
    name: "Amma's Kitchen",
    location: "Bardoli, Surat",
    rating: 4.8,
    speciality: "Authentic Fafda & Jalebi",
    image: "",
    story: "Three generations of perfecting the art of crispy Fafda. Made with love since 1965.",
  },
  {
    id: "v2",
    name: "Gujarat Snacks Co.",
    location: "Ahmedabad",
    rating: 4.6,
    speciality: "Premium Khakhra Varieties",
    image: "",
    story: "From masala to methi, our Khakhras are roasted to perfection every morning.",
  },
  {
    id: "v3",
    name: "Raju Farsan",
    location: "Rajkot",
    rating: 4.9,
    speciality: "Gathiya & Sev Master",
    image: "",
    story: "The crunchiest Gathiya in all of Saurashtra. Try once and you'll be hooked!",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Classic Crispy Fafda",
    description: "Traditional Gujarati fafda made with gram flour and ajwain, perfectly crispy and golden. Best served with papaya chutney and jalebi.",
    price: 120,
    originalPrice: 150,
    category: "fafda",
    vendor: "Amma's Kitchen",
    vendorLocation: "Bardoli",
    rating: 4.8,
    reviewCount: 234,
    image: "hero-fafda",
    badge: "Bestseller 🔥",
    isAvailable: true,
    weight: "250g",
  },
  {
    id: "p2",
    name: "Masala Khakhra",
    description: "Thin, crispy roasted wheat crackers spiced with a special masala blend. A healthy and addictive Gujarati snack.",
    price: 80,
    category: "khakhra",
    vendor: "Gujarat Snacks Co.",
    vendorLocation: "Ahmedabad",
    rating: 4.6,
    reviewCount: 189,
    image: "khakhra",
    badge: "Fresh Today 🌿",
    isAvailable: true,
    weight: "200g",
  },
  {
    id: "p3",
    name: "Thick Gathiya",
    description: "Crunchy and thick gram flour noodles, perfectly spiced. A staple Gujarati farsan that pairs well with chai.",
    price: 100,
    originalPrice: 130,
    category: "sev-gathiya",
    vendor: "Raju Farsan",
    vendorLocation: "Rajkot",
    rating: 4.9,
    reviewCount: 312,
    image: "sev-gathiya",
    badge: "Top Rated ⭐",
    isAvailable: true,
    weight: "300g",
  },
  {
    id: "p4",
    name: "Nylon Chivda Mix",
    description: "A delightful mixture of flattened rice, peanuts, curry leaves, and spices. Light, crunchy, and irresistible.",
    price: 90,
    category: "chivda",
    vendor: "Amma's Kitchen",
    vendorLocation: "Bardoli",
    rating: 4.5,
    reviewCount: 156,
    image: "chivda",
    isAvailable: true,
    weight: "250g",
  },
  {
    id: "p5",
    name: "Assorted Mithai Box",
    description: "A festive box of handmade Gujarati sweets including Mohanthal, Mesub, and Ghughra. Perfect for celebrations.",
    price: 350,
    originalPrice: 450,
    category: "sweets",
    vendor: "Gujarat Snacks Co.",
    vendorLocation: "Ahmedabad",
    rating: 4.7,
    reviewCount: 98,
    image: "sweets",
    badge: "Festival Special 🪔",
    isAvailable: true,
    weight: "500g",
  },
  {
    id: "p6",
    name: "Crispy Mathiya",
    description: "Paper-thin, spiced wheat crackers deep fried to golden perfection. A Diwali essential that everyone loves.",
    price: 110,
    category: "puri-mathiya",
    vendor: "Raju Farsan",
    vendorLocation: "Rajkot",
    rating: 4.4,
    reviewCount: 78,
    image: "puri-mathiya",
    isAvailable: true,
    weight: "200g",
  },
  {
    id: "p7",
    name: "Methi Khakhra",
    description: "Fenugreek flavored khakhra with a slightly bitter, earthy taste. Nutritious and utterly delicious.",
    price: 85,
    category: "khakhra",
    vendor: "Gujarat Snacks Co.",
    vendorLocation: "Ahmedabad",
    rating: 4.3,
    reviewCount: 112,
    image: "khakhra",
    isAvailable: true,
    weight: "200g",
  },
  {
    id: "p8",
    name: "Bhavnagari Gathiya",
    description: "The famous chunky, airy gathiya from Bhavnagar. Melt-in-mouth texture with perfect salt balance.",
    price: 95,
    originalPrice: 120,
    category: "sev-gathiya",
    vendor: "Raju Farsan",
    vendorLocation: "Rajkot",
    rating: 4.7,
    reviewCount: 267,
    image: "sev-gathiya",
    badge: "20% Off",
    isAvailable: true,
    weight: "250g",
  },
];