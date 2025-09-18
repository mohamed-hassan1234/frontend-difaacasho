import React, { useState, useEffect } from "react";
import axios from "axios";

const FreshJuice = () => {
  const [juices, setJuices] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    img: null
  });
  const [editingId, setEditingId] = useState(null);

  const apiUrl = "https://difasho-backend-1.onrender.com/api/freshjuices";

  // Fetch all juices
  const fetchJuices = async () => {
    try {
      const res = await axios.get(apiUrl);
      setJuices(res.data);
    } catch (err) {
      console.error("Fetch error:", err.message);
    }
  };

  useEffect(() => {
    fetchJuices();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "img") {
      setFormData({ ...formData, img: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Submit form (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    for (let key in formData) {
      if (formData[key] !== null) data.append(key, formData[key]);
    }

    try {
      if (editingId) {
        await axios.put(`${apiUrl}/${editingId}`, data, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        setEditingId(null);
      } else {
        await axios.post(apiUrl, data, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      }
      // Reset form and refresh list
      setFormData({
        name: "",
        category: "",
        price: "",
        quantity: "",
        description: "",
        img: null
      });
      fetchJuices();
    } catch (err) {
      console.error("Submit error:", err.response?.data?.message || err.message);
      alert(err.response?.data?.message || "Server error");
    }
  };

  // Edit juice
  const handleEdit = (juice) => {
    setEditingId(juice._id);
    setFormData({
      name: juice.name,
      category: juice.category,
      price: juice.price,
      quantity: juice.quantity,
      description: juice.description,
      img: null // keep null, only upload if changed
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete juice
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this juice?")) return;
    try {
      await axios.delete(`${apiUrl}/${id}`);
      fetchJuices();
    } catch (err) {
      console.error("Delete error:", err.response?.data?.message || err.message);
      alert(err.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Fresh Juice Management</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        className="bg-white p-6 rounded shadow mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Edit Juice" : "Add New Juice"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-4"
          required
        />

        <input
          type="file"
          name="img"
          onChange={handleChange}
          className="mt-4"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded mt-4 hover:bg-green-700"
        >
          {editingId ? "Update Juice" : "Add Juice"}
        </button>
      </form>

      {/* Juice List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {juices.map((juice) => (
          <div key={juice._id} className="border rounded shadow p-4">
            <img
              src={`https://difasho-backend-1.onrender.com/uploads/${juice.img}`}
              alt={juice.name}
              className="w-full h-48 object-cover rounded mb-2"
            />
            <h3 className="text-xl font-bold">{juice.name}</h3>
            <p className="text-gray-600">Category: {juice.category}</p>
            <p>Price: ${juice.price}</p>
            <p>Quantity: {juice.quantity}</p>
            <p>Status: {juice.status}</p>
            <p className="text-gray-700">{juice.description}</p>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => handleEdit(juice)}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(juice._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FreshJuice;
