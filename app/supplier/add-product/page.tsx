"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ArrowLeft, ImagePlus, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

interface DBCategory { _id: string; name: string; slug: string; icon: string; }
interface DBWeight { _id: string; label: string; value: string; }

const addProductSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.coerce.number().positive("Price must be greater than 0"),
  category: z.string().min(1, "Please select a category"),
  weight: z.string().min(1, "Please select a weight"),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1"),
});

type AddProductInput = z.infer<typeof addProductSchema>;

export default function AddProductPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState<DBCategory[]>([]);
  const [weights, setWeights] = useState<DBWeight[]>([]);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<AddProductInput>({
    resolver: zodResolver(addProductSchema),
    defaultValues: { quantity: 1, weight: "" },
  });

  const selectedWeight = watch("weight");

  useEffect(() => {
    fetch("/api/categories").then(r => r.json()).then(d => setCategories(d.categories || []));
    fetch("/api/weights").then(r => r.json()).then(d => setWeights(d.weights || []));
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setImageError(null);
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setImageError("Only JPEG, PNG, or WebP images allowed"); return;
    }
    if (file.size > 5 * 1024 * 1024) { setImageError("Image must be less than 5MB"); return; }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImageFile(null); setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onSubmit = async (data: AddProductInput) => {
    if (!imageFile) { setImageError("Please upload a product image"); return; }
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("file", imageFile);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok) { toast.error(uploadJson.error || "Image upload failed"); return; }

      const productRes = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, image: uploadJson.url }),
      });
      const productJson = await productRes.json();
      if (!productRes.ok) { toast.error(productJson.error || "Failed to create product"); return; }

      toast.success("Product added successfully!");
      router.push("/supplier");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="bg-gradient-to-br from-primary to-saffron-dark px-4 pt-6 pb-5 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="w-9 h-9 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-primary-foreground" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold text-primary-foreground">Add Product</h1>
            <p className="text-primary-foreground/70 text-xs">Fill in the product details</p>
          </div>
        </div>
      </header>

      <div className="px-4 mt-4">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Image Upload */}
          <div className="bg-card rounded-2xl p-4 shadow-card">
            <label className="text-sm font-semibold text-foreground mb-3 block">Product Image</label>
            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden h-48">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button type="button" onClick={removeImage} className="absolute top-2 right-2 w-8 h-8 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center shadow">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full h-40 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-2 bg-muted hover:bg-muted/70 transition-colors">
                <ImagePlus className="w-8 h-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Tap to upload image</span>
                <span className="text-xs text-muted-foreground/70">JPEG, PNG, WebP • Max 5MB</span>
              </button>
            )}
            <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} className="hidden" />
            {imageError && <p className="text-destructive text-xs mt-2">{imageError}</p>}
          </div>

          {/* Basic Info */}
          <div className="bg-card rounded-2xl p-4 shadow-card space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Product Details</h2>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Product Name</label>
              <input {...register("name")} placeholder="e.g. Classic Crispy Fafda" className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/40 transition-all" />
              {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Description</label>
              <textarea {...register("description")} rows={3} placeholder="Describe your product..." className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none" />
              {errors.description && <p className="text-destructive text-xs mt-1">{errors.description.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Category</label>
              <select {...register("category")} className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/40 transition-all appearance-none">
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.slug}>{cat.icon} {cat.name}</option>
                ))}
              </select>
              {errors.category && <p className="text-destructive text-xs mt-1">{errors.category.message}</p>}
            </div>
          </div>

          {/* Pricing, Quantity & Weight */}
          <div className="bg-card rounded-2xl p-4 shadow-card space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Pricing & Details</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Price (₹)</label>
                <input {...register("price")} type="number" min="0" step="0.01" placeholder="120" className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/40 transition-all" />
                {errors.price && <p className="text-destructive text-xs mt-1">{errors.price.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Quantity</label>
                <input {...register("quantity")} type="number" min="1" step="1" placeholder="10" className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/40 transition-all" />
                {errors.quantity && <p className="text-destructive text-xs mt-1">{errors.quantity.message}</p>}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Weight</label>
              <div className="flex flex-wrap gap-2">
                {weights.map((w) => (
                  <button key={w._id} type="button" onClick={() => setValue("weight", w.value, { shouldValidate: true })}
                    className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                      selectedWeight === w.value ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground hover:border-primary/40"
                    }`}>
                    {w.label}
                  </button>
                ))}
              </div>
              <input type="hidden" {...register("weight")} />
              {errors.weight && <p className="text-destructive text-xs mt-1">{errors.weight.message}</p>}
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-card">
            {isSubmitting ? (<><Loader2 className="w-5 h-5 animate-spin" /> Uploading & Saving...</>) : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
