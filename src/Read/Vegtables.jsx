import React, { useEffect, useState } from "react";
import axios from "axios";

const Vegtables = () => {
  const [vegs, setVegs] = useState([]);

  // Fetch vegetables
  const fetchVegs = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/greenvegs");
      const vegData = res.data.map(v => ({
        ...v,
        imgPath: `greenvegs/${v.img}` // use correct path
      }));
      setVegs(vegData);
    } catch (err) {
      console.error("Error fetching vegetables:", err);
    }
  };

  useEffect(() => {
    fetchVegs();
  }, []);

  // Add to cart
  const handleAddToCart = (veg) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find(item => item._id === veg._id);

    if (exists) {
      alert("You already selected this product. Go to cart.");
      return;
    }

    if (veg.status === "Out of Stock") return;

    cart.push(veg);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Vegetables</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {vegs.map(veg => (
          <div
            key={veg._id}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
                       <img src={`http://localhost:4000/uploads/${veg.img}`} alt={veg.name} className="w-20 h-20 object-cover rounded" />

            <h2 className="font-bold text-lg text-center">{veg.name}</h2>
            <p className="text-gray-600 text-center mb-1">{veg.description}</p>
            <p className="font-semibold mb-1">Price: ${veg.price}</p>
            <p
              className={`font-semibold mb-2 ${
                veg.status === "Available" ? "text-green-600" : "text-red-600"
              }`}
            >
              {veg.status}
            </p>
            <button
              onClick={() => handleAddToCart(veg)}
              disabled={veg.status === "Out of Stock"}
              className={`px-4 py-2 rounded font-medium w-full transition-colors ${
                veg.status === "Out of Stock"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {veg.status === "Out of Stock" ? "Unavailable" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vegtables;
