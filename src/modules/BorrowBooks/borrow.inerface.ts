import { Types } from "mongoose";

export type TBorrow = {
  book: Types.ObjectId;
  quantity: number;
  dueDate: Date;
  createdAt?: Date;
  updatedAt?: Date;
};

export type TBorrowSummary = {
  book: {
    title: string;
    isbn: string;
  };
  totalQuantity: number;
};
