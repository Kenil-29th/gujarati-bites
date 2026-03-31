"use client";

import { Search, MapPin, ChevronRight, Leaf } from "lucide-react";
import { useRouter } from "next/navigation";
import { categories, products, vendors } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { getProductImage } from "@/lib/images";

const Index = () => {
  const router = useRouter();
  const featuredProducts = products.filter((p) => p.badge);
  const dailyDeals = products.filter((p) => p.originalPrice);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card px-4 pt-4 pb-3 sticky top-0 z-40 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-xl font-display font-bold text-foreground">NastaBazaar</h1>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3 text-primary" />
              <span>Delivering to Surat, Gujarat</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full text-xs font-medium">
            <Leaf className="w-3.5 h-3.5" />
            <span>Fresh</span>
          </div>
        </div>
        <button
          onClick={() => router.push("/products")}
          className="w-full flex items-center gap-2 bg-muted rounded-xl px-4 py-2.5 text-muted-foreground text-sm"
        >
          <Search className="w-4 h-4" />
          <span>Search Fafda, Khakhra, Gathiya…</span>
        </button>
      </header>

      {/* Hero Banner */}
      <section className="mx-4 mt-4">
        <div className="relative rounded-2xl overflow-hidden h-44">
          <img src={getProductImage("hero-fafda")} alt="Fresh Gujarati Snacks" className="w-full h-full object-cover" width={1280} height={720} />
          <div className="absolute inset-0 bg-gradient-hero flex flex-col justify-end p-4">
            <span className="text-primary-foreground/80 text-xs font-medium mb-1">🌿 Today&apos;s Fresh Picks</span>
            <h2 className="text-primary-foreground text-xl font-display font-bold leading-tight">Taste of Gujarat,<br />Delivered Fresh</h2>
            <button
              onClick={() => router.push("/products")}
              className="mt-2 bg-primary-foreground text-primary font-semibold text-sm px-4 py-2 rounded-full w-fit hover:opacity-90 transition-opacity"
            >
              Order Now →
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-bold text-foreground">Categories</h2>
          <button onClick={() => router.push("/products")} className="text-xs text-primary font-medium flex items-center gap-0.5">
            See All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => router.push(`/products?category=${cat.id}`)}
              className="flex flex-col items-center gap-1.5 p-3 bg-card rounded-2xl shadow-card hover:shadow-warm transition-all active:scale-95"
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-xs font-medium text-foreground">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-bold text-foreground">🔥 Featured</h2>
          <button onClick={() => router.push("/products")} className="text-xs text-primary font-medium flex items-center gap-0.5">
            See All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Vendor Stories */}
      <section className="mt-6 px-4">
        <h2 className="font-display text-lg font-bold text-foreground mb-3">❤️ Meet Our Vendors</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {vendors.map((vendor) => (
            <div
              key={vendor.id}
              className="flex-shrink-0 w-64 bg-card rounded-2xl p-4 shadow-card"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-saffron flex items-center justify-center text-primary-foreground font-bold text-lg mb-2">
                {vendor.name[0]}
              </div>
              <h3 className="font-semibold text-sm text-foreground">{vendor.name}</h3>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3" /> {vendor.location}
              </p>
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{vendor.story}</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-xs font-medium bg-golden/10 text-accent-foreground px-2 py-0.5 rounded-full">
                  ⭐ {vendor.rating} • {vendor.speciality}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Deals */}
      <section className="mt-6 px-4 mb-4">
        <h2 className="font-display text-lg font-bold text-foreground mb-3">💰 Daily Deals</h2>
        <div className="grid grid-cols-2 gap-3">
          {dailyDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
