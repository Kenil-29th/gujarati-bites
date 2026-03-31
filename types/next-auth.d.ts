import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface User {
    id: string;
    role: "admin" | "supplier" | "customer";
  }
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: "admin" | "supplier" | "customer";
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "admin" | "supplier" | "customer";
  }
}
