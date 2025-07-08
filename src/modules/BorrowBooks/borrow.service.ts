import { startSession } from "mongoose";
import { TBorrow, TBorrowSummary } from "./borrow.inerface";
import Books from "../BookList/book.module";
import { Borrow } from "./borrow.model";

const borrowBook = async (payload: TBorrow) => {
  const session = await startSession();
  try {
    session.startTransaction();
    const book = await Books.findById(payload.book).session(session);

    if (!book) {
      throw new Error("Book not found");
    }
    if (!book.available) {
      throw new Error("Book not available");
    }
    if (book.copies < payload.quantity) {
      throw new Error("Not enough copies available");
    }
    book.copies -= payload.quantity;
    if (book.copies === 0) {
      book.available = false;
    }

    await book.save({ session });

    const result = await Borrow.create([payload], { session });
    await session.commitTransaction();
    await session.endSession();
    return result[0];
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
const getBorrowedBooksSummary = async (): Promise<TBorrowSummary[]> => {
  const result = await Borrow.aggregate([
    {
      $group: {
        _id: "$book",
        totalQuantity: { $sum: "$quantity" },
      },
    },
    {
      $lookup: {
        from: "books",
        localField: "_id",
        foreignField: "_id",
        as: "bookDetails",
      },
    },
    {
      $unwind: "$bookDetails",
    },
    {
      $project: {
        _id: 0,
        book: {
          title: "$bookDetails.title",
          isbn: "$bookDetails.isbn",
        },
        totalQuantity: 1,
      },
    },
  ]);

  return result;
};

export const BorrowService = {
  borrowBook,
  getBorrowedBooksSummary,
};
