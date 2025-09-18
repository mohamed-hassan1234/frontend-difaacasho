import React, { useEffect, useState } from "react";
import axios from "axios";

const Juices = () => {
  const [juices, setJuices] = useState([]);

  // Fetch juices
  const fetchJuices = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/freshjuices");
      const juiceData = res.data.map(j => ({
        ...j,
        imgPath: `juice/${j.img}` // correct image path
      }));
      setJuices(juiceData);
    } catch (err) {
      console.error("Error fetching juices:", err);
    }
  };

  useEffect(() => {
    fetchJuices();
  }, []);

  // Add to cart
  const handleAddToCart = (juice) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find(item => item._id === juice._id);

    if (exists) {
      alert("You already selected this product. Go to cart.");
      return;
    }

    if (juice.status === "Out of Stock") return;

    cart.push(juice);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Juices</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {juices.map(juice => (
          <div
            key={juice._id}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
             <img
              src={`http://localhost:4000/uploads/${juice.img}`}
              alt={juice.name}
              className="w-full h-48 object-cover rounded mb-2"
            />
            <h2 className="font-bold text-lg text-center">{juice.name}</h2>
            <p className="text-gray-600 text-center mb-1">{juice.description}</p>
            <p className="font-semibold mb-1">Price: ${juice.price}</p>
            <p
              className={`font-semibold mb-2 ${
                juice.status === "Available" ? "text-green-600" : "text-red-600"
              }`}
            >
              {juice.status}
            </p>
            <button
              onClick={() => handleAddToCart(juice)}
              disabled={juice.status === "Out of Stock"}
              className={`px-4 py-2 rounded font-medium w-full transition-colors ${
                juice.status === "Out of Stock"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {juice.status === "Out of Stock" ? "Unavailable" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Juices;
