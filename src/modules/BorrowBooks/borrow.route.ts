import { Router } from "express";

import { BorrowController } from "./borrow.controller";

export const useborrowRouter = Router();

useborrowRouter.post("/", BorrowController.borrowBook);
useborrowRouter.get("/", BorrowController.getBorrowedBooksSummary);
