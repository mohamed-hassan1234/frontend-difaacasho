import React, { useEffect, useState } from "react";
import axios from "axios";

const Fruits = () => {
  const [fruits, setFruits] = useState([]);

  // Fetch fruits
  const fetchFruits = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/freshfruits");
      const fruitData = res.data.map((f) => ({
        ...f,
        imgPath: `fruits/${f.img}`, // set correct path
      }));
      setFruits(fruitData);
    } catch (err) {
      console.error("Error fetching fruits:", err);
    }
  };

  useEffect(() => {
    fetchFruits();
  }, []);

  // Handle Add to Cart
  const handleAddToCart = (fruit) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((item) => item._id === fruit._id);
    if (exists) {
      alert("You already selected this product. Go to cart.");
      return;
    }

    if (fruit.status === "Out of Stock") return;

    cart.push(fruit);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Fruits</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {fruits.map((fruit) => (
          <div
            key={fruit._id}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
            <img
              src={`http://localhost:4000/uploads/${fruit.img}`}
              alt={fruit.name}
              className="h-40 w-full object-cover rounded mb-2"
            />

            <h2 className="font-bold text-lg text-center">{fruit.name}</h2>
            <p className="text-gray-600 text-center mb-1">
              {fruit.description}
            </p>
            <p className="font-semibold mb-1">Price: ${fruit.price}</p>
            <p
              className={`font-semibold mb-2 ${
                fruit.status === "Available" ? "text-green-600" : "text-red-600"
              }`}
            >
              {fruit.status}
            </p>
            <button
              onClick={() => handleAddToCart(fruit)}
              disabled={fruit.status === "Out of Stock"}
              className={`px-4 py-2 rounded font-medium w-full transition-colors ${
                fruit.status === "Out of Stock"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {fruit.status === "Out of Stock" ? "Unavailable" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Fruits;
