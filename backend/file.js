import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Create __filename and __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to data.json
const filePath = path.join(__dirname, "data.json");

// ================= READ FILE =================

const data = fs.readFileSync(filePath, "utf-8");

const products = JSON.parse(data);

console.log("SportsWear Products:");
console.log(products);

// ================= WRITE FILE =================

const newProduct = {
  id: 4,
  name: "Under Armour Sports T-Shirt",
  category: "Sportswear",
  price: 1999,
  quantity: 12
};

products.push(newProduct);

fs.writeFileSync(
  filePath,
  JSON.stringify(products, null, 2)
);

console.log("New product added successfully!");