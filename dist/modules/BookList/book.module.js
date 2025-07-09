"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const bookSchema = new mongoose_1.Schema({
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    genre: {
        type: String,
        required: true,
        trim: true,
        enum: [
            "FICTION",
            "NON_FICTION",
            "SCIENCE",
            "HISTORY",
            "BIOGRAPHY",
            "FANTASY",
        ],
    },
    isbn: { type: String, required: true },
    description: { type: String, required: false, trim: true },
    copies: { type: Number, min: 0, required: true },
    available: { type: Boolean, default: true },
}, { timestamps: true, versionKey: false });
const Books = (0, mongoose_1.model)("Books", bookSchema);
exports.default = Books;
