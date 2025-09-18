import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductsDashboard = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");

  const categories = ["all", "vegetables", "fruits", "tea", "juice", "bread", "dread"];

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const vegs = await axios.get("http://localhost:4000/api/greenvegs");
      const fruits = await axios.get("http://localhost:4000/api/freshfruits");
      const tea = await axios.get("http://localhost:4000/api/fresh");
      const juice = await axios.get("http://localhost:4000/api/freshjuices");
      const bread = await axios.get("http://localhost:4000/api/freshbreads");
      const dread = await axios.get("http://localhost:4000/api/freshdreadjuices");

      const allProducts = [
        ...vegs.data.map(p => ({ ...p, type: "vegetables", imgPath: `greenvegs/${p.img}` })),
        ...fruits.data.map(p => ({ ...p, type: "fruits", imgPath: `fruits/${p.img}` })),
        ...tea.data.map(p => ({ ...p, type: "tea", imgPath: `tea/${p.img}` })),
        ...juice.data.map(p => ({ ...p, type: "juice", imgPath: `juice/${p.img}` })),
        ...bread.data.map(p => ({ ...p, type: "bread", imgPath: `bread/${p.img}` })),
        ...dread.data.map(p => ({ ...p, type: "dread", imgPath: `dread/${p.img}` })),
      ];

      setProducts(allProducts);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle Buy
  const handleBuy = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find(item => item._id === product._id);
    if (exists) {
      alert("You already selected this product. Go to cart.");
      return;
    }

    if (product.status === "Out of Stock") return;

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
  };

  // Filter products
  const filteredProducts = category === "all"
    ? products
    : products.filter(p => p.type === category);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Category Filter */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full font-medium ${
              category === cat ? "bg-blue-600 text-white" : "bg-white border"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div
            key={product._id}
            className="bg-white p-4 rounded-lg shadow flex flex-col items-center"
          >
            {/* vegtables */}
            <img
              src={`http://localhost:4000/uploads/${product.imgPath}`}
              alt={product.name}
              className="w-32 h-32 object-cover mb-2 rounded"
            />
            {/* fruits */}
                      <img src={`http://localhost:4000/${product.img}`} alt={product.name} className="h-40 w-full object-cover rounded mb-2" />
{/* tea */}
            <img src={`http://localhost:4000/${product.img}`} alt={product.name} className="w-full h-40 object-cover mb-2" />

{/* juice */}
 <img
              src={`http://localhost:4000/${product.img}`}
              alt={product.name}
              className="h-40 w-full object-cover rounded"
            />
            {/* add the roue of dread */}
            {/* dread */}
             <img
                src={`http://localhost:4000/${product.img}`}
                alt={product.name}
                className="w-32 h-32 object-cover rounded mb-2"
              />
              {/* bread */}
                            <img
                src={`http://localhost:4000/${product.img}`}
                alt={product.name}
                className="w-32 h-32 object-cover rounded mb-2"
              />
            <h2 className="font-bold text-lg">{product.name}</h2>
            <p className="text-gray-600 text-center">{product.description}</p>
            <p className="mt-1 font-semibold">Price: ${product.price}</p>
            <p className={`mt-1 font-semibold ${
              product.status === "Available" ? "text-green-600" : "text-red-600"
            }`}>
              {product.status}
            </p>
            <button
              onClick={() => handleBuy(product)}
              disabled={product.status === "Out of Stock"}
              className={`mt-3 px-4 py-2 rounded font-medium w-full transition-colors ${
                product.status === "Out of Stock"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {product.status === "Out of Stock" ? "Unavailable" : "Buy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsDashboard;
