import React, { useEffect, useState } from "react";
import axios from "axios";

const Tea = () => {
  const [teas, setTeas] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  // ✅ Fetch tea products
  const fetchTeas = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/fresh");
      setTeas(res.data);
    } catch (err) {
      console.error("Error fetching teas:", err);
    }
  };

  // ✅ Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
    fetchTeas();
  }, []);

  // ✅ Add to cart (no duplicates allowed)
  const handleAddToCart = (tea) => {
    const exists = cartItems.find((item) => item._id === tea._id);

    if (exists) {
      alert("⚠️ You chose it already!");
      return;
    }

    if (tea.status.toLowerCase() === "out of stock") {
      alert("❌ This product is out of stock!");
      return;
    }

    const newCart = [...cartItems, tea];
    setCartItems(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    alert("✅ Product added to cart!");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Tea Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {teas.map((tea) => {
          const inCart = cartItems.some((item) => item._id === tea._id);

          return (
            <div
              key={tea._id}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col items-center"
            >
              <img
              src={`http://localhost:4000/uploads/${tea.img}`}
              alt={tea.name}
              className="w-full h-48 object-cover rounded mb-2"
            />

              <h2 className="font-bold text-lg text-center">{tea.name}</h2>
              <p className="text-gray-600 text-center mb-1">
                {tea.description}
              </p>
              <p className="font-semibold mb-1">Price: ${tea.price}</p>
              <p
                className={`font-semibold mb-2 ${
                  tea.status.toLowerCase() === "available"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {tea.status}
              </p>

              <button
                onClick={() => handleAddToCart(tea)}
                disabled={tea.status.toLowerCase() === "out of stock"}
                className={`mt-3 px-4 py-2 rounded font-medium w-full transition-colors ${
                  tea.status.toLowerCase() === "out of stock"
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {inCart
                  ? "Already Chosen"
                  : tea.status.toLowerCase() === "out of stock"
                  ? "Unavailable"
                  : "Buy"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Tea;
