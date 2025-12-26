const express = require("express")
const { protect } = require("../middleware/authMiddleware")
const { adminOnly } = require("../middleware/adminMiddleware")
const Product = require("../models/product")
const Order = require("../models/order")

const router = express.Router()

// PRODUCTS
router.post("/products", protect, adminOnly, async (req, res) => {
  const product = await Product.create(req.body)
  res.status(201).json(product)
})

router.put("/products/:id", protect, adminOnly, async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(updated)
})

router.delete("/products/:id", protect, adminOnly, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id)
  res.json({ message: "Product deleted" })
})

// ORDERS
router.get("/orders", protect, adminOnly, async (req, res) => {
  const orders = await Order.find().populate("user")
  res.json(orders)
})

module.exports = router
