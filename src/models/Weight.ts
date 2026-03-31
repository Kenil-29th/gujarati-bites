import mongoose, { Schema, models } from "mongoose";

export interface IWeight {
  label: string;
  value: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const WeightSchema = new Schema<IWeight>(
  {
    label: { type: String, required: true },
    value: { type: String, required: true, unique: true },
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Weight = models.Weight || mongoose.model<IWeight>("Weight", WeightSchema);
export default Weight;
