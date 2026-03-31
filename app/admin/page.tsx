"use client";

import { Users, Package, ShoppingCart, TrendingUp, Shield, CheckCircle, XCircle } from "lucide-react";

const adminStats = [
  { label: "Total Users", value: "1,245", icon: Users, change: "+12%" },
  { label: "Products", value: "89", icon: Package, change: "+5" },
  { label: "Orders Today", value: "47", icon: ShoppingCart, change: "+23%" },
  { label: "Revenue", value: "₹28.5K", icon: TrendingUp, change: "+18%" },
];

const Admin = () => {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card px-4 pt-6 pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <h1 className="font-display text-xl font-bold text-foreground">Admin Panel</h1>
        </div>
        <p className="text-xs text-muted-foreground mt-1">NastaBazaar Management</p>
      </header>

      <div className="px-4 mt-4 space-y-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {adminStats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-2xl p-4 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="w-5 h-5 text-primary" />
                <span className="text-xs font-medium text-secondary">{stat.change}</span>
              </div>
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Pending Approvals */}
        <div className="bg-card rounded-2xl p-4 shadow-card">
          <h2 className="font-semibold text-sm text-foreground mb-3">Pending Supplier Approvals</h2>
          <div className="space-y-3">
            {[
              { name: "Surat Farsan Hub", location: "Surat", products: "15 items" },
              { name: "Desi Nasta Corner", location: "Vadodara", products: "8 items" },
            ].map((vendor) => (
              <div key={vendor.name} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {vendor.name[0]}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{vendor.name}</p>
                  <p className="text-xs text-muted-foreground">{vendor.location} • {vendor.products}</p>
                </div>
                <div className="flex gap-1.5">
                  <button className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-destructive/10 text-destructive flex items-center justify-center">
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-card rounded-2xl p-4 shadow-card">
          <h2 className="font-semibold text-sm text-foreground mb-3">Recent Orders</h2>
          <div className="space-y-2">
            {[
              { id: "#1234", amount: "₹450", status: "Delivered", color: "text-secondary" },
              { id: "#1233", amount: "₹280", status: "In Transit", color: "text-primary" },
              { id: "#1232", amount: "₹650", status: "Preparing", color: "text-accent-foreground" },
              { id: "#1231", amount: "₹190", status: "Cancelled", color: "text-destructive" },
            ].map((order) => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-xs font-mono text-muted-foreground">{order.id}</span>
                <span className="text-sm font-medium text-foreground">{order.amount}</span>
                <span className={`text-xs font-medium ${order.color}`}>{order.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
