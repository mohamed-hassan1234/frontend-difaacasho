import React, { useEffect, useState } from "react";
import axios from "axios";

const Dread = () => {
  const [dreads, setDreads] = useState([]);

  // Fetch Dread products
  const fetchDreads = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/freshDread");
      const dreadData = res.data.map((d) => ({
        ...d,
        imgPath: `dread/${d.img}`, // correct image path
      }));
      setDreads(dreadData);
    } catch (err) {
      console.error("Error fetching Dread products:", err);
    }
  };

  useEffect(() => {
    fetchDreads();
  }, []);

  // Add to cart
  const handleAddToCart = (dread) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((item) => item._id === dread._id);

    if (exists) {
      alert("You already selected this product. Go to cart.");
      return;
    }

    if (dread.status === "Out of Stock") return;

    cart.push(dread);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Dread Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dreads.map((dread) => (
          <div
            key={dread._id}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
            <img
              src={`http://localhost:4000/uploads/${dread.img}`}
              alt={dread.name}
              className="w-32 h-32 object-cover rounded mb-2"
            />
            <h2 className="font-bold text-lg text-center">{dread.name}</h2>
            <p className="text-gray-600 text-center mb-1">
              {dread.description}
            </p>
            <p className="font-semibold mb-1">Price: ${dread.price}</p>
            <p
              className={`font-semibold mb-2 ${
                dread.status === "Available" ? "text-green-600" : "text-red-600"
              }`}
            >
              {dread.status}
            </p>
            <button
              onClick={() => handleAddToCart(dread)}
              disabled={dread.status === "outOfStock"}
              className={`px-4 py-2 rounded font-medium w-full transition-colors ${
                dread.status === "outOfStock"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {dread.status === "outOfStock" ? "Unavailable" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dread;
