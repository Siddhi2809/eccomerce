const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: {
      type: String,
      enum: ["men", "women", "kids", "accessories"],
      required: true,
      lowercase: true
    },
    description: { type: String, required: true },
    countInStock: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Prevents recompilation error
module.exports = mongoose.models.Product || mongoose.model("Product", productSchema);