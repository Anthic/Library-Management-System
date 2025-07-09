"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useborrowRouter = void 0;
const express_1 = require("express");
const borrow_controller_1 = require("./borrow.controller");
exports.useborrowRouter = (0, express_1.Router)();
exports.useborrowRouter.post("/", borrow_controller_1.BorrowController.borrowBook);
exports.useborrowRouter.get("/", borrow_controller_1.BorrowController.getBorrowedBooksSummary);
