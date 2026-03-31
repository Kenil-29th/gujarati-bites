"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, ImagePlus, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

interface DBCategory { _id: string; name: string; slug: string; icon: string; }
interface DBWeight { _id: string; label: string; value: string; }

const editProductSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.coerce.number().positive("Price must be greater than 0"),
  category: z.string().min(1, "Please select a category"),
  weight: z.string().min(1, "Please select a weight"),
  quantity: z.coerce.number().int().min(0, "Quantity must be 0 or more"),
});
type EditProductInput = z.infer<typeof editProductSchema>;

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<DBCategory[]>([]);
  const [weights, setWeights] = useState<DBWeight[]>([]);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<EditProductInput>({ resolver: zodResolver(editProductSchema) });
  const selectedWeight = watch("weight");

  useEffect(() => {
    Promise.all([
      fetch(`/api/products/${productId}`).then(r => r.json()),
      fetch("/api/categories").then(r => r.json()),
      fetch("/api/weights").then(r => r.json()),
    ]).then(([pData, cData, wData]) => {
      setCategories(cData.categories || []);
      setWeights(wData.weights || []);
      if (pData.product) {
        const p = pData.product;
        reset({ name: p.name, description: p.description, price: p.price, category: p.category, weight: p.weight, quantity: p.quantity || 1 });
        setExistingImage(p.image);
        setImagePreview(p.image);
      }
    }).catch(() => toast.error("Failed to load"))
      .finally(() => setLoading(false));
  }, [productId, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setImageError(null);
    if (!file) return;
    if (!["image/jpeg","image/png","image/webp"].includes(file.type)) { setImageError("Only JPEG, PNG, or WebP"); return; }
    if (file.size > 5*1024*1024) { setImageError("Max 5MB"); return; }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };
  const removeImage = () => { setImageFile(null); setImagePreview(existingImage); if (fileInputRef.current) fileInputRef.current.value = ""; };

  const onSubmit = async (data: EditProductInput) => {
    setIsSubmitting(true);
    try {
      let imageUrl = existingImage;
      if (imageFile) {
        const fd = new FormData(); fd.append("file", imageFile);
        const uRes = await fetch("/api/upload", { method: "POST", body: fd });
        const uJson = await uRes.json();
        if (!uRes.ok) { toast.error(uJson.error || "Upload failed"); return; }
        imageUrl = uJson.url;
      }
      const body: any = { ...data };
      if (imageUrl && imageUrl !== existingImage) body.image = imageUrl;
      const res = await fetch(`/api/products/${productId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!res.ok) { const j = await res.json(); toast.error(j.error || "Failed"); return; }
      toast.success("Product updated!");
      router.push("/supplier");
    } catch { toast.error("Something went wrong"); } finally { setIsSubmitting(false); }
  };

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="bg-gradient-to-br from-primary to-saffron-dark px-4 pt-6 pb-5 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="w-9 h-9 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-primary-foreground" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold text-primary-foreground">Edit Product</h1>
            <p className="text-primary-foreground/70 text-xs">Update product details</p>
          </div>
        </div>
      </header>
      <div className="px-4 mt-4">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="bg-card rounded-2xl p-4 shadow-card">
            <label className="text-sm font-semibold text-foreground mb-3 block">Product Image</label>
            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden h-48">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                {imageFile && <button type="button" onClick={removeImage} className="absolute top-2 right-2 w-8 h-8 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center shadow"><X className="w-4 h-4" /></button>}
                <button type="button" onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 px-3 py-1.5 bg-card/90 rounded-lg text-xs font-medium text-foreground shadow">Change</button>
              </div>
            ) : (
              <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full h-40 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-2 bg-muted hover:bg-muted/70 transition-colors">
                <ImagePlus className="w-8 h-8 text-muted-foreground" /><span className="text-sm text-muted-foreground">Tap to upload</span>
              </button>
            )}
            <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} className="hidden" />
            {imageError && <p className="text-destructive text-xs mt-2">{imageError}</p>}
          </div>
          <div className="bg-card rounded-2xl p-4 shadow-card space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Product Details</h2>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Product Name</label>
              <input {...register("name")} className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/40" />
              {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Description</label>
              <textarea {...register("description")} rows={3} className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
              {errors.description && <p className="text-destructive text-xs mt-1">{errors.description.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Category</label>
              <select {...register("category")} className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/40 appearance-none">
                <option value="">Select a category</option>
                {categories.map(cat => <option key={cat._id} value={cat.slug}>{cat.icon} {cat.name}</option>)}
              </select>
              {errors.category && <p className="text-destructive text-xs mt-1">{errors.category.message}</p>}
            </div>
          </div>
          <div className="bg-card rounded-2xl p-4 shadow-card space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Pricing & Details</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Price (₹)</label>
                <input {...register("price")} type="number" min="0" step="0.01" className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/40" />
                {errors.price && <p className="text-destructive text-xs mt-1">{errors.price.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Quantity</label>
                <input {...register("quantity")} type="number" min="0" step="1" className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/40" />
                {errors.quantity && <p className="text-destructive text-xs mt-1">{errors.quantity.message}</p>}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Weight</label>
              <div className="flex flex-wrap gap-2">
                {weights.map(w => (
                  <button key={w._id} type="button" onClick={() => setValue("weight", w.value, { shouldValidate: true })}
                    className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${selectedWeight === w.value ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground hover:border-primary/40"}`}>
                    {w.label}
                  </button>
                ))}
              </div>
              <input type="hidden" {...register("weight")} />
              {errors.weight && <p className="text-destructive text-xs mt-1">{errors.weight.message}</p>}
            </div>
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-card">
            {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</> : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
