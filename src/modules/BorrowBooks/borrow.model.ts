import { model, Schema, SchemaTypes } from "mongoose";
import { TBorrow } from "./borrow.inerface";

const borrowSchema = new Schema<TBorrow>(
  {
    book: { type: SchemaTypes.ObjectId, ref: "Books", required: true },
    quantity: { type: Number, required: true },
    dueDate: { type: Date, required: true },
  },
  { timestamps: true, versionKey: false }
);
export const Borrow = model<TBorrow>("Borrow", borrowSchema);
