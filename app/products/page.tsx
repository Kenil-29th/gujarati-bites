"use client";

import { Suspense, useState, useEffect } from "react";
import { ArrowLeft, Search, SlidersHorizontal, Package } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/data/products";
import { Star, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface DBProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  weight: string;
  quantity: number;
  image: string;
  vendor: string;
  vendorLocation: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  isAvailable: boolean;
}

function DBProductCard({ product }: { product: DBProduct }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const cartProduct = {
    id: product._id,
    name: product.name,
    description: product.description,
    price: product.price,
    category: product.category,
    vendor: product.vendor,
    vendorLocation: product.vendorLocation,
    rating: product.rating,
    reviewCount: product.reviewCount,
    image: product.image,
    badge: product.badge,
    isAvailable: product.isAvailable,
    weight: product.weight,
  };

  return (
    <div
      className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 cursor-pointer group"
      onClick={() => router.push(`/product/${product._id}?source=db`)}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm text-foreground line-clamp-1">{product.name}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">{product.vendor}</p>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-3.5 h-3.5 fill-golden text-golden" />
          <span className="text-xs font-medium text-foreground">{product.rating || "New"}</span>
          {product.reviewCount > 0 && (
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          )}
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="font-bold text-base text-foreground">₹{product.price}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(cartProduct as any);
            }}
            className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-saffron-dark transition-colors active:scale-90"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

const ProductsContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [dbProducts, setDbProducts] = useState<DBProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setDbProducts(data.products || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = dbProducts.filter((p) => {
    if (!p.isAvailable) return false;
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.vendor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card px-4 pt-4 pb-3 sticky top-0 z-40 shadow-card">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => router.back()} className="text-foreground">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search snacks…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-full"
            />
          </div>
          <button className="p-2 bg-muted rounded-xl text-foreground">
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          <button
            onClick={() => setActiveCategory("all")}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeCategory === "all" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeCategory === cat.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </header>

      <div className="px-4 mt-4">
        {loading ? (
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-card rounded-2xl overflow-hidden animate-pulse">
                <div className="h-40 bg-muted" />
                <div className="p-3 space-y-2">
                  <div className="h-3 bg-muted rounded w-3/4" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-3">{filtered.length} snacks found</p>
            {filtered.length === 0 ? (
              <div className="text-center py-16">
                <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">
                  {dbProducts.length === 0
                    ? "No products available yet. Check back soon!"
                    : "No snacks found. Try a different search!"}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {filtered.map((product) => (
                  <DBProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default function Products() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ProductsContent />
    </Suspense>
  );
}
