import Link from "next/link";
import { ShieldX } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
      <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
        <ShieldX className="w-8 h-8 text-destructive" />
      </div>
      <h1 className="font-display text-2xl font-bold text-foreground mb-2">Access Denied</h1>
      <p className="text-muted-foreground text-sm mb-6 max-w-xs">
        You don&apos;t have permission to view this page. Please contact support if you think this is a mistake.
      </p>
      <Link
        href="/"
        className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
      >
        Back to Home
      </Link>
    </div>
  );
}
