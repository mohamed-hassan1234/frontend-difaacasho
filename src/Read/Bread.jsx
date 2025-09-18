import React, { useEffect, useState } from "react";
import axios from "axios";

const Bread = () => {
  const [breads, setBreads] = useState([]);

  // Fetch breads
  const fetchBreads = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/freshbreads");
      const breadData = res.data.map((b) => ({
        ...b,
        imgPath: `bread/${b.img}`, // correct image path
      }));
      setBreads(breadData);
    } catch (err) {
      console.error("Error fetching breads:", err);
    }
  };

  useEffect(() => {
    fetchBreads();
  }, []);

  // Add to cart
  const handleAddToCart = (bread) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((item) => item._id === bread._id);

    if (exists) {
      alert("You already selected this product. Go to cart.");
      return;
    }

    if (bread.status === "Out of Stock") return;

    cart.push(bread);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Bread</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {breads.map((bread) => (
          <div
            key={bread._id}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
            <img
              src={`http://localhost:4000/uploads/${bread.img}`}
              alt={bread.name}
              className="w-32 h-32 object-cover rounded mb-2"
            />
            <h2 className="font-bold text-lg text-center">{bread.name}</h2>
            <p className="text-gray-600 text-center mb-1">
              {bread.description}
            </p>
            <p className="font-semibold mb-1">Price: ${bread.price}</p>
            <p
              className={`font-semibold mb-2 ${
                bread.status === "Available" ? "text-green-600" : "text-red-600"
              }`}
            >
              {bread.status}
            </p>
            <button
              onClick={() => handleAddToCart(bread)}
              disabled={bread.status === "outOfStock"}
              className={`px-4 py-2 rounded font-medium w-full transition-colors ${
                bread.status === "outOfStock"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {bread.status === "outOfStock" ? "Unavailable" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bread;
