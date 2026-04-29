import express from "express";
import mongoose from "mongoose";
import BookModel from "../models/Book.model.js";
import {
  createBookValidation,
  updateBookValidation,
  handleValidationErrors,
  idValidation
} from "../validators/bookValidator.js";

const router = express.Router();

// ---- req contains everything the client sends:
// req.body     // JSON data (POST request)
// req.params   // URL params (/books/:id)
// req.query    // query string (?page=2)
// req.headers  // request headers

// ---- res is how you reply to the client:
// res.send("hello")
// res.json({ message: "ok" })
// res.status(201).json(data)

// Create a new book
// add an array of middleware functions that validate the request body (User Input)
router.post(
  "/",
  createBookValidation,
  handleValidationErrors,
  async (req, res) => {
    try {
      const newBook = await BookModel.create(req.body);
      res.status(201).json(newBook);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
);

router.get("/", async (req, res) => {
  try {
    const bookList = await BookModel.find();
    res.status(200).send(bookList);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/:id", idValidation, handleValidationErrors, async (req, res) => {
  try {
    const { id } = req.params;
    const book = await BookModel.findById(id);
    if (!book) {
      return res.status(404).json({ message: req.t("bookNotFound") });
    }
    res.status(200).send(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete("/:id", idValidation, handleValidationErrors, async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await BookModel.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).json({ message: req.t("bookNotFound") });
    }
    res.status(200).json({ message: req.t("bookDeleteSuccessfully") });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// --- PUT for full update where PATCH for partial update
router.put(
  "/:id",
  idValidation,
  updateBookValidation,
  handleValidationErrors,
  async (req, res) => {
    try {
      const { id } = req.params;
      const updatedBook = await BookModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      if (!updatedBook) {
        return res.status(404).json({ message: req.t("bookNotFound") });
      }
      res
        .status(200)
        .json({ message: req.t("bookUpdateSuccessfully"), updatedBook });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
);

export default router;
