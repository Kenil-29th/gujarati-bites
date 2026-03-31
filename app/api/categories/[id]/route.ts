import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Category from "@/models/Category";
import mongoose from "mongoose";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !["admin", "supplier"].includes(session.user.role))
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { name, icon } = await req.json();
    await connectDB();

    const category = await Category.findOne({ _id: new mongoose.Types.ObjectId(params.id) } as any);
    if (!category) return NextResponse.json({ error: "Not found" }, { status: 404 });

    if (name) {
      category.name = name;
      category.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    }
    if (icon) category.icon = icon;
    await category.save();

    return NextResponse.json({ category });
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !["admin", "supplier"].includes(session.user.role))
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const category = await Category.findOne({ _id: new mongoose.Types.ObjectId(params.id) } as any);
    if (!category) return NextResponse.json({ error: "Not found" }, { status: 404 });

    category.isActive = false;
    await category.save();

    return NextResponse.json({ message: "Category deleted" });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
