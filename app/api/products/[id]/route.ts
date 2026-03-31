import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import mongoose from "mongoose";
import { z } from "zod";

const updateSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().min(5).optional(),
  price: z.number().positive().optional(),
  category: z.string().min(1).optional(),
  weight: z.string().min(1).optional(),
  quantity: z.number().int().min(0).optional(),
  image: z.string().url().optional(),
});

function idFilter(id: string, extra?: Record<string, any>) {
  return { _id: new mongoose.Types.ObjectId(id), ...extra } as any;
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const product = await Product.findOne(idFilter(params.id, { isDeleted: { $ne: true } }));
    if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    return NextResponse.json({ product });
  } catch {
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "supplier")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success)
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });

    await connectDB();
    const product = await Product.findOne(idFilter(params.id, { isDeleted: { $ne: true } }));
    if (!product || product.supplierId.toString() !== session.user.id)
      return NextResponse.json({ error: "Product not found" }, { status: 404 });

    Object.assign(product, parsed.data);
    await product.save();
    return NextResponse.json({ product });
  } catch {
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function PATCH(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "supplier")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const product = await Product.findOne(idFilter(params.id));
    if (!product || product.supplierId.toString() !== session.user.id)
      return NextResponse.json({ error: "Product not found" }, { status: 404 });

    product.isAvailable = !product.isAvailable;
    await product.save();
    return NextResponse.json({ product });
  } catch {
    return NextResponse.json({ error: "Failed to toggle product" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "supplier")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const product = await Product.findOne(idFilter(params.id));
    if (!product || product.supplierId.toString() !== session.user.id)
      return NextResponse.json({ error: "Product not found" }, { status: 404 });

    product.isDeleted = true;
    await product.save();
    return NextResponse.json({ message: "Product deleted" });
  } catch {
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
