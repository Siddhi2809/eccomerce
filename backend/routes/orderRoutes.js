const express = require("express");
// Ensure the path and casing (order vs Order) matches your file in /models
const Order = require("../models/order"); 
const sendOrderEmail = require("../utils/sendEmail");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

/* CREATE ORDER */
// backend/routes/orderRoutes.js


router.post("/", protect, async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    const savedOrder = await newOrder.save();

    // 🚨 TRIGGER EMAIL HERE
    await sendOrderEmail(savedOrder);

    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: "Order placement failed" });
  }
});

/* ADMIN: GET ALL ORDERS */
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().populate("items.product");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// ✅ This must match how you import it in server.js
module.exports = router;