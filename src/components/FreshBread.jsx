import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FreshBread = () => {
  const [breads, setBreads] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    status: "available",
    img: null,
  });
  const [editingId, setEditingId] = useState(null);
  const [previewImg, setPreviewImg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch all breads
  const fetchBreads = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get("https://difasho-backend-1.onrender.com/api/freshBreads");
      setBreads(res.data);
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch breads");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBreads();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "img") {
      setFormData({ ...formData, img: files[0] });
      if (files[0]) setPreviewImg(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Submit form (create/update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    // Append form data
    data.append("name", formData.name);
    data.append("category", formData.category);
    data.append("price", formData.price);
    data.append("quantity", formData.quantity);
    data.append("description", formData.description);
    data.append("status", formData.status);
    if (formData.img) data.append("img", formData.img);

    try {
      if (editingId) {
        await axios.put(
          `https://difasho-backend-1.onrender.com/api/freshBreads/${editingId}`,
          data,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        setEditingId(null);
        toast.success("Bread updated successfully!");
      } else {
        await axios.post("https://difasho-backend-1.onrender.com/api/freshBreads", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Bread added successfully!");
      }

      // Reset form
      setFormData({
        name: "",
        category: "",
        price: "",
        quantity: "",
        description: "",
        status: "available",
        img: null,
      });
      setPreviewImg(null);
      fetchBreads();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save bread");
    }
  };

  // Edit bread
  const handleEdit = (bread) => {
    setEditingId(bread._id);
    setFormData({
      name: bread.name,
      category: bread.category,
      price: bread.price,
      quantity: bread.quantity,
      description: bread.description,
      status: bread.status,
      img: null, // new image can be uploaded
    });
    setPreviewImg(`https://difasho-backend-1.onrender.com/uploads/${bread.img}`);
    
    // Smooth scroll to form
    document.getElementById('bread-form').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  // Delete bread
  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await axios.delete(`https://difasho-backend-1.onrender.com/api/freshBreads/${id}`);
        toast.success(`${name} deleted successfully!`);
        fetchBreads();
      } catch (err) {
        console.error(err);
        toast.error("Failed to delete bread");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 py-8 px-4">
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Fresh Bread Inventory</h1>
          <p className="text-amber-700 max-w-2xl mx-auto">
            Manage your bakery's fresh bread selection with this elegant inventory system
          </p>
        </div>

        {/* Form Section */}
        <div id="bread-form" className="bg-white rounded-2xl shadow-xl p-6 mb-12 transition-all duration-300 hover:shadow-2xl animate-slide-in-left">
          <h2 className="text-2xl font-semibold text-amber-900 mb-6 pb-2 border-b border-amber-200">
            {editingId ? "Edit Bread" : "Add New Bread"}
          </h2>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Bread Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-amber-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-1">Category</label>
                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-amber-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-1">Price ($)</label>
                <input
                  type="text"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-amber-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-1">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-amber-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-1">Description</label>
                <textarea
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-amber-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              
              {/* <div>
                <label className="block text-sm font-medium text-amber-800 mb-1">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-amber-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="available">Available</option>
                  <option value="outOfStock">Out of Stock</option>
                </select>
              </div> */}
              
              <div>
                <label className="block text-sm font-medium text-amber-800 mb-1">Image</label>
                <input
                  type="file"
                  name="img"
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-amber-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100 transition-all duration-200"
                />
              </div>
              
              {previewImg && (
                <div className="mt-2">
                  <img
                    src={previewImg}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-lg border-2 border-amber-300 shadow-md transition-transform duration-300 hover:scale-105"
                  />
                </div>
              )}
            </div>
            
            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                {editingId ? "Update Bread" : "Add Bread"}
              </button>
              
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setFormData({
                      name: "",
                      category: "",
                      price: "",
                      quantity: "",
                      description: "",
                      status: "available",
                      img: null,
                    });
                    setPreviewImg(null);
                  }}
                  className="w-full mt-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg transition-all duration-300"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Bread List */}
        <div className="mb-8 animate-fade-in-up">
          <h2 className="text-2xl font-semibold text-amber-900 mb-6">Bread Collection</h2>
          
          {isLoading ? (
            <div className="flex justify-center items-center h-40">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
            </div>
          ) : breads.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl shadow animate-pulse">
              <p className="text-amber-700 text-lg">No breads available. Add some using the form above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {breads.map((bread) => (
                <div 
                  key={bread._id} 
                  className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in"
                >
                  <div className="relative">
                    <img
                      src={`https://difasho-backend-1.onrender.com/uploads/${bread.img}`}
                      alt={bread.name}
                      className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${bread.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {bread.status === 'available' ? 'Available' : 'Out of Stock'}
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="font-bold text-xl text-amber-900 mb-2">{bread.name}</h3>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="text-sm">
                        <span className="text-amber-600 font-medium">Category:</span> {bread.category}
                      </div>
                      <div className="text-sm">
                        <span className="text-amber-600 font-medium">Price:</span> ${bread.price}
                      </div>
                      <div className="text-sm">
                        <span className="text-amber-600 font-medium">Qty:</span> {bread.quantity}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">{bread.description}</p>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(bread)}
                        className="flex-1 bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center hover:scale-105"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(bread._id, bread.name)}
                        className="flex-1 bg-red-100 hover:bg-red-200 text-red-800 font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center hover:scale-105"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FreshBread;