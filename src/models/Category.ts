import mongoose, { Schema, models } from "mongoose";

export interface ICategory {
  name: string;
  slug: string;
  icon: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    icon: { type: String, default: "📦" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Category = models.Category || mongoose.model<ICategory>("Category", CategorySchema);
export default Category;
