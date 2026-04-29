import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  bookName: {
    type: String,
    required: [true, "Book name is required"],
    minlength: [5, "Book name must be at least 5 characters long"],
    maxlength: [100, "Book name cannot exceed 100 characters"]
  },
  countInStock: {
    type: Number,
    required: [true, "Stock count is required"],
    min: [1, "Stock count cannot be less than 1"],
    max: [255, "Stock count cannot exceed 255"]
  },
  price: {
    type: Number,
    required: [true, "Book price is required"],
    min: [1, "Book price cannot be less than 1"],
    max: [10000, "Book price cannot exceed $10000"]
  },
  dateCreate: {
    type: Date,
    default: Date.now
  },
  image: {
    type: String,
    default: "",
    validate: {
      validator: function(value){
        if(!value) return true;
        return /^https?:\/\/.+/.test(value)
      },
      message: "Image must be a valid URL"
    }
  }
});

// Create a virtual field called id that returns a cleaner version ("662fabc123...") of MongoDB’s _id.
bookSchema.virtual("id").get(function () {
  return this._id.toHexString();
});
// Virtuals are NOT included in JSON by default, so set it true to show it in JSON
bookSchema.set("toJSON", { virtuals: true });

const BookModel = mongoose.model("Book", bookSchema);

export default BookModel;
