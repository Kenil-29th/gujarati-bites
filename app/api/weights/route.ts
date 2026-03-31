import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Weight from "@/models/Weight";

export async function GET() {
  try {
    await connectDB();
    const weights = await (Weight.find as any)({ isActive: true }).sort({ sortOrder: 1 });
    return NextResponse.json({ weights });
  } catch {
    return NextResponse.json({ error: "Failed to fetch weights" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !["admin", "supplier"].includes(session.user.role))
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { label, value, sortOrder } = await req.json();
    if (!label || !value) return NextResponse.json({ error: "Label and value required" }, { status: 400 });

    await connectDB();
    const existing = await (Weight.findOne as any)({ value });
    if (existing) return NextResponse.json({ error: "Weight already exists" }, { status: 409 });

    const weight = await Weight.create({ label, value, sortOrder: sortOrder || 0 });
    return NextResponse.json({ weight }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create weight" }, { status: 500 });
  }
}
