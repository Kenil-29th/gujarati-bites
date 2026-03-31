import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Weight from "@/models/Weight";
import mongoose from "mongoose";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !["admin", "supplier"].includes(session.user.role))
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { label, value, sortOrder } = await req.json();
    await connectDB();

    const weight = await Weight.findOne({ _id: new mongoose.Types.ObjectId(params.id) } as any);
    if (!weight) return NextResponse.json({ error: "Not found" }, { status: 404 });

    if (label) weight.label = label;
    if (value) weight.value = value;
    if (sortOrder !== undefined) weight.sortOrder = sortOrder;
    await weight.save();

    return NextResponse.json({ weight });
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
    const weight = await Weight.findOne({ _id: new mongoose.Types.ObjectId(params.id) } as any);
    if (!weight) return NextResponse.json({ error: "Not found" }, { status: 404 });

    weight.isActive = false;
    await weight.save();

    return NextResponse.json({ message: "Weight deleted" });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
