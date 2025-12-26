// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/Users");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        // 🚨 ADD RETURN HERE
        return res.status(401).json({ message: "Not authorized, user not found" });
      }

      return next(); // 🚨 ADD RETURN HERE
    } catch (error) {
      console.error("Token Error:", error);
      // 🚨 ADD RETURN HERE
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    // 🚨 ADD RETURN HERE
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

module.exports = { protect };