const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/Users");
const products = require("./data/products");

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const importData = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany();

    await Product.insertMany(products);

    await User.create({
      name: "Super Admin",
      email: "admin@luxe.com",
      password: "Admin@123",
      role: "admin",
    });

    console.log("✅ Products + Admin inserted");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
