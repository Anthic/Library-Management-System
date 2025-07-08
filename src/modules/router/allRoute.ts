import { Router } from "express";
import { useBookRoute } from "../BookList/book.route";
import { useborrowRouter } from "../BorrowBooks/borrow.route";

const router = Router();
router.use("/api/books", useBookRoute);
router.use("/api/borrow", useborrowRouter);
export default router;
