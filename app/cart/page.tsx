"use client";

import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { getProductImage } from "@/lib/images";
import { toast } from "sonner";

const Cart = () => {
  const router = useRouter();
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();

  const deliveryFee = totalPrice > 300 ? 0 : 30;
  const grandTotal = totalPrice + deliveryFee;

  const handleCheckout = () => {
    toast.success("Order placed successfully! 🎉", {
      description: "Your delicious snacks are on their way!",
    });
    clearCart();
    router.push("/");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 pb-20">
        <ShoppingBag className="w-16 h-16 text-muted-foreground/40 mb-4" />
        <h2 className="font-display text-xl font-bold text-foreground mb-1">Your cart is empty</h2>
        <p className="text-sm text-muted-foreground mb-4">Add some tasty Gujarati snacks!</p>
        <button
          onClick={() => router.push("/products")}
          className="bg-gradient-saffron text-primary-foreground font-semibold px-6 py-2.5 rounded-full"
        >
          Browse Snacks
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-44">
      <header className="bg-card px-4 pt-4 pb-3 sticky top-0 z-40 shadow-card flex items-center gap-3">
        <button onClick={() => router.back()} className="text-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold text-foreground">My Cart</h1>
        <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-medium ml-auto">
          {items.length} items
        </span>
      </header>

      <div className="px-4 mt-4 space-y-3">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="bg-card rounded-2xl p-3 shadow-card flex gap-3 animate-fade-in-up">
            <img
              src={getProductImage(product.image)}
              alt={product.name}
              className="w-20 h-20 rounded-xl object-cover"
              loading="lazy"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-foreground truncate">{product.name}</h3>
              <p className="text-xs text-muted-foreground">{product.vendor}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="font-bold text-foreground">₹{product.price * quantity}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-foreground"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-semibold text-foreground min-w-[16px] text-center">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(product.id)}
              className="self-start text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-50 space-y-3">
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Delivery</span>
            <span className={deliveryFee === 0 ? "text-secondary font-medium" : ""}>
              {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
            </span>
          </div>
          {deliveryFee > 0 && (
            <p className="text-xs text-primary">Add ₹{300 - totalPrice} more for free delivery!</p>
          )}
          <div className="flex justify-between font-bold text-foreground text-base pt-1 border-t border-border">
            <span>Total</span>
            <span>₹{grandTotal}</span>
          </div>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full bg-gradient-saffron text-primary-foreground font-semibold py-3.5 rounded-xl active:scale-[0.98] transition-transform"
        >
          Place Order • ₹{grandTotal}
        </button>
      </div>
    </div>
  );
};

export default Cart;
