import { Router } from "express";
import { bookController } from "./book.controller";

export const useBookRoute = Router();

useBookRoute.post("/", bookController.postBook);
useBookRoute.get("/:bookId", bookController.getBookById);
useBookRoute.put("/:bookId", bookController.updateBook);
useBookRoute.delete("/:bookId", bookController.deleteBook);
useBookRoute.get("/", bookController.getBook);
