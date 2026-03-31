"use client";

import { Home, Search, ShoppingCart, User, Store, LogIn, LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { useMemo } from "react";

type NavItem = {
  icon: typeof Home;
  label: string;
  path: string;
  action?: () => void;
};

const BottomNav = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();
  const { data: session, status } = useSession();

  const navItems = useMemo<NavItem[]>(() => {
    const items: NavItem[] = [
      { icon: Home, label: "Home", path: "/" },
      { icon: Search, label: "Browse", path: "/products" },
      { icon: ShoppingCart, label: "Cart", path: "/cart" },
    ];

    if (status === "authenticated" && session?.user) {
      const role = session.user.role;
      if (role === "supplier") {
        items.push({ icon: Store, label: "Vendor", path: "/supplier" });
      } else if (role === "admin") {
        items.push({ icon: User, label: "Admin", path: "/admin" });
      }
      items.push({
        icon: LogOut,
        label: "Logout",
        path: "#",
        action: () => signOut({ callbackUrl: "/login" }),
      });
    } else {
      items.push({ icon: LogIn, label: "Login", path: "/login" });
    }

    return items;
  }, [session, status]);

  // Hide on auth pages
  if (pathname === "/login" || pathname === "/register") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-elevated md:hidden">
      <div className="flex items-center justify-around py-2 px-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <button
              key={item.path + item.label}
              onClick={() => item.action ? item.action() : router.push(item.path)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all relative ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isActive && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-1 bg-primary rounded-full" />
              )}
              <item.icon className="w-5 h-5" />
              {item.label === "Cart" && totalItems > 0 && (
                <span className="absolute -top-1 -right-0.5 w-4.5 h-4.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] h-[18px]">
                  {totalItems}
                </span>
              )}
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
