import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const API_BASE = "https://difasho-backend-1.onrender.com/api/freshdreadjuices";

const FreshDread = () => {
  const [juices, setJuices] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    category: "",
    description: "",
    img: null
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const fetchJuices = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_BASE);
      setJuices(res.data || []);
    } catch (err) {
      console.error("Fetch juices error:", err);
      Swal.fire({
        icon: 'error',
        title: 'Load Failed',
        text: 'Could not load juices. Check server or console for details.',
        background: '#1f2937',
        color: '#fff',
        confirmButtonColor: '#2563eb'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJuices();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "img") {
      setFormData((p) => ({ ...p, img: files && files[0] ? files[0] : null }));
      
      // Create image preview
      if (files && files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setImagePreview(e.target.result);
        };
        reader.readAsDataURL(files[0]);
      } else {
        setImagePreview(null);
      }
    } else {
      setFormData((p) => ({ ...p, [name]: value }));
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      quantity: "",
      category: "",
      description: "",
      img: null
    });
    setEditingId(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.price || !formData.quantity) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Information',
        text: 'Please fill name, price and quantity.',
        background: '#1f2937',
        color: '#fff',
        confirmButtonColor: '#2563eb'
      });
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("price", formData.price);
    data.append("quantity", formData.quantity);
    data.append("category", formData.category);
    data.append("description", formData.description);
    if (formData.img) data.append("img", formData.img);

    try {
      setLoading(true);
      if (editingId) {
        await axios.put(`${API_BASE}/${editingId}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        
        Swal.fire({
          icon: 'success',
          title: 'Updated!',
          text: 'Juice has been updated successfully.',
          background: '#1f2937',
          color: '#fff',
          confirmButtonColor: '#10b981',
          timer: 2000,
          showConfirmButton: false
        });
      } else {
        await axios.post(API_BASE, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        
        Swal.fire({
          icon: 'success',
          title: 'Added!',
          text: 'New juice has been added successfully.',
          background: '#1f2937',
          color: '#fff',
          confirmButtonColor: '#10b981',
          timer: 2000,
          showConfirmButton: false
        });
      }

      // Reload list and reset form
      await fetchJuices();
      resetForm();
    } catch (err) {
      console.error("Submit error:", err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.response?.data?.message || err.message,
        background: '#1f2937',
        color: '#fff',
        confirmButtonColor: '#2563eb'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (juice) => {
    setEditingId(juice._id);
    setFormData({
      name: juice.name || "",
      price: juice.price || "",
      quantity: juice.quantity || "",
      category: juice.category || "",
      description: juice.description || "",
      img: null
    });
    setImagePreview(`https://difasho-backend-1.onrender.com/uploads/${juice.img}`);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      background: '#1f2937',
      color: '#fff',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Yes, delete it!'
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${API_BASE}/${id}`);
      // Remove locally without refetching all:
      setJuices((prev) => prev.filter((j) => j._id !== id));
      
      Swal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'Juice has been deleted.',
        background: '#1f2937',
        color: '#fff',
        confirmButtonColor: '#10b981',
        timer: 2000,
        showConfirmButton: false
      });
    } catch (err) {
      console.error("Delete error:", err);
      Swal.fire({
        icon: 'error',
        title: 'Delete Failed',
        text: err.response?.data?.message || err.message,
        background: '#1f2937',
        color: '#fff',
        confirmButtonColor: '#2563eb'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Fresh Dread Juices</h1>
          <p className="text-lg text-gray-600">Premium Quality, Freshly Squeezed</p>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-10 animate-slide-up">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            {editingId ? "Update Juice" : "Add New Juice"}
          </h2>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Juice Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                <input
                  type="text"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                <div className="flex items-center space-x-4">
                  <label className="flex-1 cursor-pointer">
                    <div className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition">
                      Choose File
                    </div>
                    <input 
                      type="file" 
                      name="img" 
                      onChange={handleChange} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </label>
                  
                  {imagePreview && (
                    <div className="h-10 w-10 rounded-md overflow-hidden border">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="h-full w-full object-cover" 
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2 flex justify-end space-x-3 pt-4">
              {editingId && (
                <button 
                  type="button" 
                  onClick={resetForm}
                  className="px-5 py-2 rounded-lg bg-gray-300 text-gray-700 font-medium hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              )}
              <button 
                type="submit" 
                disabled={loading}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition disabled:opacity-50 flex items-center"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {editingId ? "Updating..." : "Adding..."}
                  </>
                ) : (
                  editingId ? "Update Juice" : "Add Juice"
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Juice Cards Grid */}
        {loading && juices.length === 0 && (
          <div className="flex justify-center my-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}

        {juices.length === 0 && !loading && (
          <div className="text-center py-12 bg-white rounded-2xl shadow">
            <p className="text-xl text-gray-500">No juices found. Add your first juice!</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {juices.map((juice, index) => (
            <div 
              key={juice._id} 
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={`https://difasho-backend-1.onrender.com/uploads/${juice.img}`}
                  alt={juice.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => (e.target.src = "https://via.placeholder.com/300x200?text=No+Image")}
                />
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${juice.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {juice.status || 'available'}
                  </span>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{juice.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{juice.description}</p>
                
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Price</p>
                    <p className="font-semibold text-blue-600">${juice.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">In Stock</p>
                    <p className="font-semibold">{juice.quantity}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-gray-500">Category</p>
                    <p className="font-semibold">{juice.category || 'Uncategorized'}</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleEdit(juice)}
                    className="flex-1 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium hover:bg-blue-200 transition"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(juice._id)}
                    className="flex-1 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default FreshDread;