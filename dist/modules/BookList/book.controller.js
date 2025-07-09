"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookController = void 0;
const book_module_1 = __importDefault(require("./book.module"));
const postBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const loadBook = req.body;
        const bookPost = yield book_module_1.default.create(loadBook);
        res.status(201).json({
            success: true,
            message: "Book created successfully.",
            data: bookPost,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create book.",
            error,
        });
    }
});
const getBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { filter, sortBy = "createdAt", sort = "desc", limit = "10", } = req.query;
        const query = {};
        const sortBykey = sort === "desc" ? -1 : 1;
        if (filter) {
            const genres = filter.toUpperCase().split(",");
            query.genre = { $in: genres };
        }
        const books = yield book_module_1.default.find(query)
            .sort({
            [sortBy]: sortBykey,
        })
            .limit(parseInt(limit || "10"));
        res.status(201).json({
            success: true,
            message: "Book getting successfully.",
            data: books,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to get book.",
            error,
        });
    }
});
const getBookById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bookId = req.params.bookId;
        const bookById = yield book_module_1.default.findById(bookId);
        res.status(201).json({
            success: true,
            message: "Book getting by id successfully.",
            data: bookById,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to get book by id.",
            error,
        });
    }
});
const updateBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bookId = req.params.bookId;
        const updateBook = yield book_module_1.default.findByIdAndUpdate(bookId, req.body, {
            new: true,
            runValidators: true,
        });
        res.status(201).json({
            success: true,
            message: "Book updatting by id successfully.",
            data: updateBook,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update book by id.",
            error,
        });
    }
});
const deleteBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bookId = req.params.bookId;
        const deleteMango = yield book_module_1.default.findByIdAndDelete(bookId);
        res.json({
            success: true,
            message: "Book deleted  Successfully ",
            deleteMango,
        });
    }
    catch (error) {
        res.json({
            success: false,
            message: "Book doesnt updated Successfully ",
            error,
        });
    }
});
exports.bookController = {
    postBook,
    getBook,
    getBookById,
    updateBook,
    deleteBook
};
