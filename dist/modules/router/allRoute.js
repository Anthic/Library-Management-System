"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const book_route_1 = require("../BookList/book.route");
const borrow_route_1 = require("../BorrowBooks/borrow.route");
const router = (0, express_1.Router)();
router.use("/api/books", book_route_1.useBookRoute);
router.use("/api/borrow", borrow_route_1.useborrowRouter);
exports.default = router;
