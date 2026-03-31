import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Category from "@/models/Category";
import Weight from "@/models/Weight";

const seedCategories = [
  { name: "Fafda", slug: "fafda", icon: "🥙" },
  { name: "Khakhra", slug: "khakhra", icon: "🫓" },
  { name: "Sev / Gathiya", slug: "sev-gathiya", icon: "🍜" },
  { name: "Chivda", slug: "chivda", icon: "🥜" },
  { name: "Sweets", slug: "sweets", icon: "🍬" },
  { name: "Puri / Mathiya", slug: "puri-mathiya", icon: "🫓" },
];

const seedWeights = [
  { label: "100g", value: "100g", sortOrder: 1 },
  { label: "200g", value: "200g", sortOrder: 2 },
  { label: "250g", value: "250g", sortOrder: 3 },
  { label: "300g", value: "300g", sortOrder: 4 },
  { label: "500g", value: "500g", sortOrder: 5 },
  { label: "1kg", value: "1kg", sortOrder: 6 },
];

export async function POST() {
  try {
    await connectDB();

    let catCount = 0;
    for (const cat of seedCategories) {
      const exists = await (Category.findOne as any)({ slug: cat.slug });
      if (!exists) {
        await Category.create(cat);
        catCount++;
      }
    }

    let weightCount = 0;
    for (const w of seedWeights) {
      const exists = await (Weight.findOne as any)({ value: w.value });
      if (!exists) {
        await Weight.create(w);
        weightCount++;
      }
    }

    return NextResponse.json({
      message: `Seeded ${catCount} categories and ${weightCount} weights`,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: "Seed failed" }, { status: 500 });
  }
}
