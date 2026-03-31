"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Star, Minus, Plus, ShoppingCart, Heart, Share2, Loader2 } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { getProductImage } from "@/lib/images";
import { toast } from "sonner";

interface DBProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  weight: string;
  image: string;
  vendor: string;
  vendorLocation: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  isAvailable: boolean;
}

const ProductDetail = () => {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;
  const source = searchParams.get("source");
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const [dbProduct, setDbProduct] = useState<DBProduct | null>(null);
  const [loading, setLoading] = useState(source === "db");

  // Static product fallback
  const staticProduct = products.find((p) => p.id === id);

  useEffect(() => {
    if (source === "db") {
      fetch(`/api/products/${id}`)
        .then((res) => res.json())
        .then((data) => setDbProduct(data.product || null))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [id, source]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Use DB product if available, otherwise static
  const product = dbProduct
    ? {
        id: dbProduct._id,
        name: dbProduct.name,
        description: dbProduct.description,
        price: dbProduct.price,
        category: dbProduct.category,
        vendor: dbProduct.vendor,
        vendorLocation: dbProduct.vendorLocation,
        rating: dbProduct.rating,
        reviewCount: dbProduct.reviewCount,
        image: dbProduct.image,
        badge: dbProduct.badge,
        isAvailable: dbProduct.isAvailable,
        weight: dbProduct.weight,
        isDB: true,
      }
    : staticProduct
    ? { ...staticProduct, isDB: false }
    : null;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const imgSrc = product.isDB ? product.image : getProductImage(product.image);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product as any);
    toast.success(`Added ${quantity}x ${product.name} to cart!`, {
      description: `₹${product.price * quantity} total`,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="relative">
        <img src={imgSrc} alt={product.name} className="w-full h-72 object-cover" />
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
          <button onClick={() => router.back()} className="w-9 h-9 bg-card/80 backdrop-blur rounded-full flex items-center justify-center text-foreground">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            <button onClick={() => setLiked(!liked)} className="w-9 h-9 bg-card/80 backdrop-blur rounded-full flex items-center justify-center">
              <Heart className={`w-5 h-5 ${liked ? "fill-destructive text-destructive" : "text-foreground"}`} />
            </button>
            <button className="w-9 h-9 bg-card/80 backdrop-blur rounded-full flex items-center justify-center text-foreground">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        {product.badge && (
          <span className="absolute bottom-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      <div className="px-4 pt-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">{product.name}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              by {product.vendor}{product.vendorLocation ? ` • ${product.vendorLocation}` : ""}
            </p>
          </div>
          <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-lg font-medium">{product.weight}</span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1 bg-golden/10 px-2 py-0.5 rounded-full">
            <Star className="w-3.5 h-3.5 fill-golden text-golden" />
            <span className="text-sm font-semibold text-foreground">{product.rating || "New"}</span>
          </div>
          {product.reviewCount > 0 && (
            <span className="text-xs text-muted-foreground">{product.reviewCount} reviews</span>
          )}
        </div>

        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-2xl font-bold text-foreground">₹{product.price}</span>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold text-foreground text-sm mb-1.5">Description</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
        </div>

        <div className="mt-5">
          <h3 className="font-semibold text-foreground text-sm mb-2">Reviews</h3>
          <div className="space-y-3">
            {[
              { name: "Priya S.", text: "Absolutely delicious! Tastes like homemade. Will order again! 🤤", rating: 5 },
              { name: "Rajesh M.", text: "Fresh and crispy. Delivered on time. Great packaging.", rating: 4 },
            ].map((review, i) => (
              <div key={i} className="bg-muted rounded-xl p-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                    {review.name[0]}
                  </div>
                  <span className="text-xs font-medium text-foreground">{review.name}</span>
                  <div className="flex ml-auto">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} className="w-3 h-3 fill-golden text-golden" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 flex items-center gap-3 z-50">
        <div className="flex items-center gap-3 bg-muted rounded-xl px-3 py-2">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-7 h-7 rounded-full bg-card flex items-center justify-center text-foreground">
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-semibold text-foreground min-w-[20px] text-center">{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)} className="w-7 h-7 rounded-full bg-card flex items-center justify-center text-foreground">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-gradient-saffron text-primary-foreground font-semibold py-3 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart • ₹{product.price * quantity}
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
