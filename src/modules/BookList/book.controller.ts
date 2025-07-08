import { Request, Response } from "express";
import Books from "./book.module";
import { FilterQuery } from "mongoose";
import { IBook } from "./book.interface";

const postBook = async (req: Request, res: Response) => {
  try {
    const loadBook = req.body;
    const bookPost = await Books.create(loadBook);
    res.status(201).json({
      success: true,
      message: "Book created successfully.",
      data: bookPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create book.",
      error,
    });
  }
};

const getBook = async (req: Request, res: Response) => {
  try {
    const {
      filter,
      sortBy = "createdAt",
      sort = "desc",
      limit = "10",
    } = req.query;

    const query: FilterQuery<IBook> = {};
    const sortBykey = sort === "desc" ? -1 : 1;
    if (filter) {
      const genres = (filter as string).toUpperCase().split(",");
      query.genre = { $in: genres };
    }
    const books = await Books.find(query)
      .sort({
        [sortBy as string]: sortBykey,
      })
      .limit(parseInt((limit as string) || "10"));
    res.status(201).json({
      success: true,
      message: "Book getting successfully.",
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get book.",
      error,
    });
  }
};

const getBookById = async (req: Request, res: Response) => {
  try {
    const bookId = req.params.bookId;
    const bookById = await Books.findById(bookId);

    res.status(201).json({
      success: true,
      message: "Book getting by id successfully.",
      data: bookById,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get book by id.",
      error,
    });
  }
};
const updateBook = async (req: Request, res: Response) => {
  try {
    const bookId = req.params.bookId;
    const updateBook = await Books.findByIdAndUpdate(bookId, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(201).json({
      success: true,
      message: "Book updatting by id successfully.",
      data: updateBook,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update book by id.",
      error,
    });
  }
};
const deleteBook = async (req: Request, res: Response) => {
  try {
    const bookId = req.params.bookId;
    const deleteMango = await Books.findByIdAndDelete(bookId);
    res.json({
      success: true,
      message: "Book deleted  Successfully ",
      deleteMango,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Book doesnt updated Successfully ",
      error,
    });
  }
};
export const bookController = {
  postBook,
  getBook,
  getBookById,
  updateBook,
  deleteBook
};
