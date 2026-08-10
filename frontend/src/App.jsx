import { useEffect, useState } from "react";
import API from "./services/api";
import ProductForm from "./components/ProductForm";

function App() {
  const [products, setProducts] = useState([]);

  // Get all products from backend
  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Add product
  const addProduct = async (product) => {
    try {
      await API.post("/products", product);

      alert("Product Added Successfully!");

      // Refresh product list
      fetchProducts();
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Error adding product");
    }
  };

  // Load products when page opens
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-gray-900 text-white py-6 shadow-lg">
        <h1 className="text-4xl font-bold text-center">
          🏆 SportsWear Hub
        </h1>

        <p className="text-center text-gray-300 mt-2">
          Sports Product Management System
        </p>
      </header>

      {/* Product Form */}
      <div className="py-10 px-4">
        <ProductForm addProduct={addProduct} />
      </div>

      {/* Product List */}
      <div className="max-w-6xl mx-auto px-6 pb-10">

        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Sports Products
        </h2>

        {products.length === 0 ? (
          <p className="text-center text-gray-500">
            No products available.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md p-6"
              >

                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {product.name}
                </h3>

                <p className="text-gray-600 mb-2">
                  Category: {product.category}
                </p>

                <p className="text-lg font-semibold text-blue-600 mb-2">
                  ₹{product.price}
                </p>

                <p className="text-gray-600">
                  Quantity: {product.quantity}
                </p>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default App;