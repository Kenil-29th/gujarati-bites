"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Package, TrendingUp, Settings, Plus, ImageOff, Pencil, Trash2,
  ToggleRight, BarChart3, ShoppingBag, Tag, ClipboardList,
} from "lucide-react";
import { toast } from "sonner";

interface ProductItem { _id: string; name: string; price: number; image: string; isAvailable: boolean; category: string; quantity: number; weight: string; }
interface CategoryItem { _id: string; name: string; slug: string; icon: string; }
interface WeightItem { _id: string; label: string; value: string; sortOrder: number; }
type Tab = "products" | "categories" | "weights" | "orders" | "analytics";

export default function SupplierPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [tab, setTab] = useState<Tab>("products");
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [weights, setWeights] = useState<WeightItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newCatName, setNewCatName] = useState("");
  const [newCatIcon, setNewCatIcon] = useState("");
  const [newWeightLabel, setNewWeightLabel] = useState("");

  useEffect(() => {
    Promise.all([
      session?.user?.id ? fetch(`/api/products?supplierId=${session.user.id}`).then(r => r.json()) : { products: [] },
      fetch("/api/categories").then(r => r.json()),
      fetch("/api/weights").then(r => r.json()),
    ]).then(([pData, cData, wData]) => {
      setProducts(pData.products || []);
      setCategories(cData.categories || []);
      setWeights(wData.weights || []);
    }).finally(() => setLoading(false));
  }, [session]);

  const toggleProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "PATCH" });
    if (res.ok) { setProducts(prev => prev.map(p => p._id === id ? { ...p, isAvailable: !p.isAvailable } : p)); toast.success("Status updated"); }
  };
  const deleteProduct = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) { setProducts(prev => prev.filter(p => p._id !== id)); toast.success("Deleted"); }
  };

  const addCategory = async () => {
    if (!newCatName.trim()) return;
    const res = await fetch("/api/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: newCatName, icon: newCatIcon || "📦" }) });
    const data = await res.json();
    if (res.ok) { setCategories(prev => [...prev, data.category]); setNewCatName(""); setNewCatIcon(""); toast.success("Category added"); }
    else toast.error(data.error);
  };
  const deleteCategory = async (id: string) => {
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) { setCategories(prev => prev.filter(c => c._id !== id)); toast.success("Removed"); }
  };
  const addWeight = async () => {
    if (!newWeightLabel.trim()) return;
    const res = await fetch("/api/weights", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ label: newWeightLabel, value: newWeightLabel, sortOrder: weights.length + 1 }) });
    const data = await res.json();
    if (res.ok) { setWeights(prev => [...prev, data.weight]); setNewWeightLabel(""); toast.success("Weight added"); }
    else toast.error(data.error);
  };
  const deleteWeight = async (id: string) => {
    const res = await fetch(`/api/weights/${id}`, { method: "DELETE" });
    if (res.ok) { setWeights(prev => prev.filter(w => w._id !== id)); toast.success("Removed"); }
  };

  const tabs: { id: Tab; label: string; icon: typeof Package }[] = [
    { id: "products", label: "Products", icon: ShoppingBag },
    { id: "categories", label: "Categories", icon: Tag },
    { id: "weights", label: "Weights", icon: Package },
    { id: "orders", label: "Orders", icon: ClipboardList },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];
  const totalRevenue = products.reduce((sum, p) => sum + p.price * (p.quantity || 0), 0);
  const activeProducts = products.filter(p => p.isAvailable).length;

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-gradient-saffron px-4 pt-6 pb-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-primary-foreground">Vendor Dashboard</h1>
            <p className="text-primary-foreground/80 text-xs mt-0.5">{session?.user?.name || "Vendor"} • NastaBazaar</p>
          </div>
          <button className="w-9 h-9 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <Settings className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>
      </header>

      <div className="px-4 -mt-3">
        <div className="bg-card rounded-2xl shadow-card p-1.5 flex gap-1 overflow-x-auto scrollbar-hide">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${tab === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>
              <t.icon className="w-3.5 h-3.5" /> {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4 space-y-4">

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <>
            <button onClick={() => router.push("/supplier/add-product")} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-3 rounded-2xl hover:opacity-90 transition-opacity">
              <Plus className="w-4 h-4" /> Add Product
            </button>
            {loading ? (
              <div className="space-y-3">{[1,2].map(i => <div key={i} className="h-20 bg-card rounded-2xl animate-pulse" />)}</div>
            ) : products.length === 0 ? (
              <div className="text-center py-10 bg-card rounded-2xl shadow-card">
                <Package className="w-10 h-10 text-muted-foreground/40 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No products yet</p>
              </div>
            ) : (
              products.map(product => (
                <div key={product._id} className="bg-card rounded-2xl p-3 shadow-card">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                      {product.image ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><ImageOff className="w-5 h-5 text-muted-foreground" /></div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                      <p className="text-xs text-muted-foreground">₹{product.price} • {product.weight} • Qty: {product.quantity ?? 0}</p>
                    </div>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${product.isAvailable ? "bg-secondary/10 text-secondary" : "bg-destructive/10 text-destructive"}`}>
                      {product.isAvailable ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-border/50">
                    <button onClick={() => router.push(`/supplier/edit-product/${product._id}`)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-primary/10 text-primary text-xs font-medium"><Pencil className="w-3.5 h-3.5" /> Edit</button>
                    <button onClick={() => toggleProduct(product._id)} className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium ${product.isAvailable ? "bg-golden/10 text-accent-foreground" : "bg-secondary/10 text-secondary"}`}>
                      <ToggleRight className="w-3.5 h-3.5" /> {product.isAvailable ? "Deactivate" : "Activate"}
                    </button>
                    <button onClick={() => deleteProduct(product._id, product.name)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-destructive/10 text-destructive text-xs font-medium"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {/* CATEGORIES TAB */}
        {tab === "categories" && (
          <>
            <div className="bg-card rounded-2xl p-4 shadow-card space-y-3">
              <h2 className="text-sm font-semibold text-foreground">Add Category</h2>
              <div className="flex gap-2">
                <input value={newCatIcon} onChange={e => setNewCatIcon(e.target.value)} placeholder="🍜" className="w-14 bg-muted rounded-xl px-3 py-2.5 text-center text-sm outline-none focus:ring-2 focus:ring-primary/40" />
                <input value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="Category name" className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/40" onKeyDown={e => e.key === "Enter" && addCategory()} />
                <button onClick={addCategory} className="bg-primary text-primary-foreground px-4 rounded-xl text-sm font-medium"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <h2 className="text-sm font-semibold text-foreground mb-3">Categories ({categories.length})</h2>
              {categories.length === 0 ? <p className="text-sm text-muted-foreground text-center py-4">No categories yet</p> : (
                <div className="space-y-2">
                  {categories.map(cat => (
                    <div key={cat._id} className="flex items-center justify-between py-2 px-3 bg-muted/50 rounded-xl">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{cat.icon}</span>
                        <span className="text-sm font-medium text-foreground">{cat.name}</span>
                      </div>
                      <button onClick={() => deleteCategory(cat._id)} className="w-7 h-7 rounded-full bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* WEIGHTS TAB */}
        {tab === "weights" && (
          <>
            <div className="bg-card rounded-2xl p-4 shadow-card space-y-3">
              <h2 className="text-sm font-semibold text-foreground">Add Weight</h2>
              <div className="flex gap-2">
                <input value={newWeightLabel} onChange={e => setNewWeightLabel(e.target.value)} placeholder="e.g. 750g" className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/40" onKeyDown={e => e.key === "Enter" && addWeight()} />
                <button onClick={addWeight} className="bg-primary text-primary-foreground px-4 rounded-xl text-sm font-medium"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <h2 className="text-sm font-semibold text-foreground mb-3">Weights ({weights.length})</h2>
              {weights.length === 0 ? <p className="text-sm text-muted-foreground text-center py-4">No weights yet</p> : (
                <div className="flex flex-wrap gap-2">
                  {weights.map(w => (
                    <div key={w._id} className="flex items-center gap-1.5 bg-muted/50 rounded-full px-3 py-1.5">
                      <span className="text-sm font-medium text-foreground">{w.label}</span>
                      <button onClick={() => deleteWeight(w._id)} className="w-5 h-5 rounded-full bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* ORDERS TAB */}
        {tab === "orders" && (
          <div className="bg-card rounded-2xl p-4 shadow-card">
            <h2 className="font-semibold text-sm text-foreground mb-3">Recent Orders</h2>
            <div className="space-y-3">
              {[
                { id: "#1234", customer: "Priya S.", items: "Fafda x2, Gathiya x1", amount: "₹340", status: "Preparing", statusColor: "bg-golden/10 text-accent-foreground" },
                { id: "#1233", customer: "Rajesh M.", items: "Khakhra x3", amount: "₹240", status: "Delivered", statusColor: "bg-secondary/10 text-secondary" },
                { id: "#1232", customer: "Anita P.", items: "Chivda x1, Sweets Box", amount: "₹440", status: "New", statusColor: "bg-primary/10 text-primary" },
                { id: "#1231", customer: "Kiran D.", items: "Mathiya x2", amount: "₹220", status: "Shipped", statusColor: "bg-primary/10 text-primary" },
                { id: "#1230", customer: "Meena T.", items: "Gathiya x1, Fafda x1", amount: "₹220", status: "Delivered", statusColor: "bg-secondary/10 text-secondary" },
              ].map(order => (
                <div key={order.id} className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
                  <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{order.customer[0]}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">{order.id}</span>
                      <span className="font-medium text-sm text-foreground">{order.customer}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{order.items} • {order.amount}</p>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${order.statusColor}`}>{order.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {tab === "analytics" && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-card rounded-2xl p-4 shadow-card text-center">
                <ShoppingBag className="w-6 h-6 text-primary mx-auto mb-1" />
                <p className="text-2xl font-bold text-foreground">{products.length}</p>
                <p className="text-[10px] text-muted-foreground">Total Products</p>
              </div>
              <div className="bg-card rounded-2xl p-4 shadow-card text-center">
                <Package className="w-6 h-6 text-secondary mx-auto mb-1" />
                <p className="text-2xl font-bold text-foreground">{activeProducts}</p>
                <p className="text-[10px] text-muted-foreground">Active Products</p>
              </div>
              <div className="bg-card rounded-2xl p-4 shadow-card text-center">
                <TrendingUp className="w-6 h-6 text-primary mx-auto mb-1" />
                <p className="text-2xl font-bold text-foreground">₹{totalRevenue.toLocaleString()}</p>
                <p className="text-[10px] text-muted-foreground">Inventory Value</p>
              </div>
              <div className="bg-card rounded-2xl p-4 shadow-card text-center">
                <Tag className="w-6 h-6 text-accent-foreground mx-auto mb-1" />
                <p className="text-2xl font-bold text-foreground">{categories.length}</p>
                <p className="text-[10px] text-muted-foreground">Categories</p>
              </div>
            </div>
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <h2 className="font-semibold text-sm text-foreground mb-3">Products by Category</h2>
              {categories.length === 0 ? <p className="text-sm text-muted-foreground text-center py-4">No data yet</p> : (
                <div className="space-y-2">
                  {categories.map(cat => {
                    const count = products.filter(p => p.category === cat.slug).length;
                    const pct = products.length > 0 ? (count / products.length) * 100 : 0;
                    return (
                      <div key={cat._id}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-foreground font-medium">{cat.icon} {cat.name}</span>
                          <span className="text-muted-foreground">{count} items</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <h2 className="font-semibold text-sm text-foreground mb-3">Stock Overview</h2>
              <div className="space-y-2">
                {products.slice(0, 5).map(p => (
                  <div key={p._id} className="flex items-center justify-between py-1.5">
                    <span className="text-xs text-foreground truncate flex-1">{p.name}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${(p.quantity || 0) > 10 ? "bg-secondary/10 text-secondary" : (p.quantity || 0) > 0 ? "bg-golden/10 text-accent-foreground" : "bg-destructive/10 text-destructive"}`}>
                      {p.quantity || 0} in stock
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
