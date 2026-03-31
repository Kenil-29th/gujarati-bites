import mongoose, { Schema, models } from "mongoose";

export interface IProduct {
  name: string;
  description: string;
  price: number;
  category: string;
  weight: string;
  quantity: number;
  image: string;
  supplierId: mongoose.Types.ObjectId;
  vendor: string;
  vendorLocation: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  isAvailable: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    weight: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0, default: 1 },
    image: { type: String, required: true },
    supplierId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    vendor: { type: String, required: true },
    vendorLocation: { type: String, default: "" },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    badge: { type: String },
    isAvailable: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Product = models.Product || mongoose.model<IProduct>("Product", ProductSchema);
export default Product;
