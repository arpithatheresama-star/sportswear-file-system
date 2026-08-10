import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const PORT = 8000;

// Create __filename and __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to data.json
const filePath = path.join(__dirname, "data.json");

// Middleware
app.use(express.json());

// CORS Middleware
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type"
  );

  next();
});
// ================= FILE SYSTEM FUNCTIONS =================

// Read Products from data.json
const readProducts = () => {
  try {
    const data = fs.readFileSync(filePath, "utf-8");

    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Write Products to data.json
const writeProducts = (products) => {
  fs.writeFileSync(
    filePath,
    JSON.stringify(products, null, 2)
  );
};
// ================= GET PRODUCTS =================

app.get("/products", (req, res) => {
  const products = readProducts();

  res.status(200).json(products);
});

// ================= POST PRODUCT =================

app.post("/products", (req, res) => {
  const newProduct = req.body;

  const products = readProducts();

  newProduct.id =
    products.length > 0
      ? Math.max(...products.map((product) => product.id)) + 1
      : 1;

  products.push(newProduct);

  writeProducts(products);

  res.status(201).json({
    message: "Product Added Successfully",
    product: newProduct
  });
});
// ================= START SERVER =================

app.listen(PORT, () => {
  console.log(`SportsWear Server running on http://localhost:${PORT}`);
});
