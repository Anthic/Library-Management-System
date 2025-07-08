import { Request, Response } from "express";
import { BorrowService } from "./borrow.service";

const borrowBook = async (req: Request, res: Response) => {
  const result = await BorrowService.borrowBook(req.body);
  res.send({
    success: true,
    message: "Book borrowed successfully",
    data: result,
  });
};
const getBorrowedBooksSummary = async (req: Request, res: Response) => {
  const result = await BorrowService.getBorrowedBooksSummary();

  res.send({
    success: true,
    message: "Borrowed books summary retrieved successfully",
    data: result,
  });
};
export const BorrowController = {
  borrowBook,
  getBorrowedBooksSummary,
};
