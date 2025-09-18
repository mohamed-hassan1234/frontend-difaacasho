import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FreshTea = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    img: null,
  });
  const [editingId, setEditingId] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [currentImage, setCurrentImage] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const API_URL = "https://difasho-backend-1.onrender.com/api/freshteas";

  // Fetch all tea items
  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setItems(res.data);
      setTimeout(() => setLoading(false), 800);
    } catch (err) {
      console.error("Fetch error:", err.message);
      setLoading(false);
      toast.error("Failed to fetch tea items");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "img") {
      setFormData({ ...formData, img: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    
    // Clear error when user types
    if (formErrors[name]) {
      setFormErrors({...formErrors, [name]: ""});
    }
  };

  // Validate form
  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.category.trim()) errors.category = "Category is required";
    if (!formData.price || formData.price <= 0) errors.price = "Valid price is required";
    if (!formData.quantity || formData.quantity < 0) errors.quantity = "Valid quantity is required";
    if (!formData.description.trim()) errors.description = "Description is required";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit form (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please fix the form errors");
      return;
    }
    
    const data = new FormData();
    for (let key in formData) {
      if (formData[key] !== null) data.append(key, formData[key]);
    }

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Tea updated successfully! 🍵");
        setEditingId(null);
      } else {
        await axios.post(API_URL, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("New tea added successfully! 🌿");
      }

      // Reset form
      setFormData({
        name: "",
        category: "",
        price: "",
        quantity: "",
        description: "",
        img: null,
      });
      setCurrentImage(null);
      setFormErrors({});

      fetchItems();
    } catch (err) {
      console.error("Submit error:", err.response?.data?.message || err.message);
      toast.error(err.response?.data?.message || "Server error");
    }
  };

  // Edit item
  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      quantity: item.quantity,
      description: item.description,
      img: null, // Keep as null initially
    });
    setCurrentImage(`https://difasho-backend-1.onrender.com/uploads/${item.img}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast.info("Editing " + item.name);
  };

  // Show delete confirmation
  const showDeleteConfirmation = (id) => {
    const item = items.find(item => item._id === id);
    setItemToDelete(item);
    setShowDeleteConfirm(true);
  };

  // Delete item after confirmation
  const confirmDelete = async () => {
    try {
      await axios.delete(`${API_URL}/${itemToDelete._id}`);
      toast.success(`${itemToDelete.name} deleted successfully`);
      fetchItems();
    } catch (err) {
      console.error("Delete error:", err.response?.data?.message || err.message);
      toast.error(err.response?.data?.message || "Server error during deletion");
    } finally {
      setShowDeleteConfirm(false);
      setItemToDelete(null);
    }
  };

  // Cancel delete
  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setItemToDelete(null);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      name: "",
      category: "",
      price: "",
      quantity: "",
      description: "",
      img: null,
    });
    setCurrentImage(null);
    setFormErrors({});
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case "In Stock": return "bg-green-100 text-green-800";
      case "Low Stock": return "bg-yellow-100 text-yellow-800";
      case "Out of Stock": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-green-50 py-8 px-4">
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
      
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full animate-slide-up">
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 rounded-full flex items-center justify-center mr-3 bg-red-100 text-red-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Confirm Deletion</h3>
            </div>
            
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <span className="font-semibold text-amber-800">"{itemToDelete?.name}"</span>? This action cannot be undone.
            </p>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center p-4 bg-amber-100 rounded-full mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-amber-800 mb-3">Tea Collection Manager</h1>
          <p className="text-lg text-amber-600 max-w-2xl mx-auto">
            Curate your premium tea collection with our elegant management system
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-green-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-12 border border-amber-100 animate-slide-up">
          <div className="flex items-center mb-6">
            <div className={`h-10 w-10 rounded-full flex items-center justify-center mr-3 ${editingId ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
              {editingId ? 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg> :
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">
              {editingId ? `Edit Tea Item` : "Add New Tea"}
            </h2>
            {editingId && (
              <button 
                onClick={cancelEdit}
                className="ml-auto text-sm text-red-500 hover:text-red-700 flex items-center bg-red-50 py-1 px-3 rounded-lg transition-colors"
              >
                Cancel Edit
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g., Jasmine Pearl"
                  value={formData.name}
                  onChange={handleChange}
                  className={`border ${formErrors.name ? 'border-red-300' : 'border-gray-300'} rounded-lg p-3 w-full focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200`}
                  required
                />
                {formErrors.name && <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
             <input type="text"  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={`border ${formErrors.category ? 'border-red-300' : 'border-gray-300'} rounded-lg p-3 w-full focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200`}
                  required />

                {formErrors.category && <p className="mt-1 text-sm text-red-600">{formErrors.category}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
                <input
                  type="number"
                  name="price"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  className={`border ${formErrors.price ? 'border-red-300' : 'border-gray-300'} rounded-lg p-3 w-full focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200`}
                  required
                />
                {formErrors.price && <p className="mt-1 text-sm text-red-600">{formErrors.price}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                <input
                  type="number"
                  name="quantity"
                  placeholder="0"
                  min="0"
                  value={formData.quantity}
                  onChange={handleChange}
                  className={`border ${formErrors.quantity ? 'border-red-300' : 'border-gray-300'} rounded-lg p-3 w-full focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200`}
                  required
                />
                {formErrors.quantity && <p className="mt-1 text-sm text-red-600">{formErrors.quantity}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
              <textarea
                name="description"
                placeholder="Describe the tea's flavor, origin, and characteristics..."
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className={`border ${formErrors.description ? 'border-red-300' : 'border-gray-300'} rounded-lg p-3 w-full focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200`}
                required
              />
              {formErrors.description && <p className="mt-1 text-sm text-red-600">{formErrors.description}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tea Image {!editingId && '*'}</label>
              
              {editingId && currentImage && (
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Current Image:</p>
                  <img src={currentImage} alt="Current tea" className="h-32 object-cover rounded-lg border border-gray-200" />
                </div>
              )}
              
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-lg transition-all duration-200 hover:border-amber-400">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600 justify-center">
                    <label htmlFor="img" className="relative cursor-pointer bg-white rounded-md font-medium text-amber-600 hover:text-amber-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-amber-500">
                      <span>Upload an image</span>
                      <input 
                        id="img" 
                        name="img" 
                        type="file" 
                        className="sr-only" 
                        onChange={handleChange}
                        accept="image/*"
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  {editingId && (
                    <p className="text-xs text-amber-600 mt-2">Leave empty to keep current image</p>
                  )}
                </div>
              </div>
              {formData.img && (
                <p className="mt-2 text-sm text-green-600 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {formData.img.name} selected
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium py-3 px-4 rounded-lg shadow-md hover:from-amber-600 hover:to-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
            >
              {editingId ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Update Tea
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Add New Tea
                </>
              )}
            </button>
          </form>
        </div>

        {/* Items List */}
        <div className="mb-8 flex items-center justify-between border-b border-amber-200 pb-4">
          <h2 className="text-2xl font-bold text-amber-800">Tea Collection</h2>
          <span className="text-sm text-amber-600 bg-amber-100 py-1 px-3 rounded-full">{items.length} items</span>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow border border-amber-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-4 text-xl font-medium text-amber-800">No tea items found</h3>
            <p className="mt-2 text-amber-600">Get started by adding your first tea product</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => (
              <div 
                key={item._id} 
                className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg border border-amber-100 transform hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative">
                  <img
                    src={`https://difasho-backend-1.onrender.com/uploads/${item.img}`}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <span className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
                
                <div className="p-5">
                  <h3 className="text-xl font-bold text-amber-900 mb-2">{item.name}</h3>
                  <p className="text-sm text-amber-600 font-medium mb-3">{item.category}</p>
                  
                  <div className="flex justify-between items-center mb-3">
                    <div className="text-2xl font-bold text-amber-700">${item.price}</div>
                    <div className="text-sm text-amber-500 bg-amber-50 py-1 px-2 rounded-md">Qty: {item.quantity}</div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 bg-amber-50 text-amber-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-amber-100 transition-colors duration-200 flex items-center justify-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </button>
                    <button
                      onClick={() => showDeleteConfirmation(item._id)}
                      className="flex-1 bg-red-50 text-red-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors duration-200 flex items-center justify-center"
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
          animation: fade-in 0.6s ease-out forwards;
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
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

export default FreshTea;