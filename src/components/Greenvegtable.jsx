import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FiEdit2, FiTrash2, FiPlus, FiX, FiUpload, FiCheck } from "react-icons/fi";

const Greenvegtable = () => {
  const [vegs, setVegs] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    img: null,
  });
  const [editingId, setEditingId] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  const apiURL = "https://difasho-backend-1.onrender.com/api/greenvegs";
  const uploadsURL = "https://difasho-backend-1.onrender.com/uploads/";

  // Fetch all green veggies
  const fetchVegs = async () => {
    try {
      const res = await axios.get(apiURL);
      setVegs(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch vegetables");
    }
  };

  useEffect(() => {
    fetchVegs();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "img") {
      setFormData({ ...formData, img: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Create or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    for (const key in formData) {
      // Only append image if it's a new file
      if (key === "img" && formData[key] !== null) {
        data.append(key, formData[key]);
      } else if (key !== "img") {
        data.append(key, formData[key]);
      }
    }

    try {
      if (editingId) {
        await axios.put(`${apiURL}/${editingId}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Vegetable updated successfully!");
      } else {
        await axios.post(apiURL, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Vegetable added successfully!");
      }
      // Clear form
      setFormData({ name: "", category: "", price: "", quantity: "", description: "", img: null });
      setEditingId(null);
      setCurrentImage(null);
      setIsFormVisible(false);
      
      // Clear file input
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';
      
      fetchVegs();
    } catch (error) {
      console.error(error);
      toast.error("Operation failed. Please try again.");
    }
  };

  // Edit
  const handleEdit = (veg) => {
    setFormData({
      name: veg.name,
      category: veg.category,
      price: veg.price,
      quantity: veg.quantity,
      description: veg.description,
      img: null,
    });
    setEditingId(veg._id);
    setCurrentImage(veg.img ? `${uploadsURL}${veg.img}` : null);
    setIsFormVisible(true);
    
    // Smooth scroll to form
    document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setFormData({ name: "", category: "", price: "", quantity: "", description: "", img: null });
    setEditingId(null);
    setCurrentImage(null);
    setIsFormVisible(false);
    
    // Clear file input
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = '';
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this vegetable?")) {
      try {
        await axios.delete(`${apiURL}/${id}`);
        toast.success("Vegetable deleted successfully!");
        fetchVegs();
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete vegetable");
      }
    }
  };

  // Toggle form visibility
  const toggleFormVisibility = () => {
    setIsFormVisible(!isFormVisible);
    if (editingId && !isFormVisible) {
      setEditingId(null);
      setFormData({ name: "", category: "", price: "", quantity: "", description: "", img: null });
      setCurrentImage(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 text-gray-800">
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
      
      <div className="container mx-auto p-4">
        {/* Header */}
        <header className="flex justify-between items-center mb-8 py-6 border-b border-green-200">
          <div>
            <h1 className="text-4xl font-bold text-green-800">Fresh Greens Inventory</h1>
            <p className="text-green-600 mt-2">Manage your vegetable inventory with ease</p>
          </div>
          
          <button
            onClick={toggleFormVisibility}
            className={`flex items-center px-5 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${isFormVisible ? 'bg-red-500 hover:bg-red-600' : 'bg-green-600 hover:bg-green-700'} text-white font-semibold shadow-md`}
          >
            {isFormVisible ? <FiX size={18} className="mr-2" /> : <FiPlus size={18} className="mr-2" />}
            {isFormVisible ? 'Close Form' : 'Add New Vegetable'}
          </button>
        </header>

        {/* Form Section */}
        <section 
          id="form-section"
          className={`mb-10 transition-all duration-500 overflow-hidden ${isFormVisible ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="p-8 rounded-2xl bg-white shadow-xl border border-green-100">
            <h2 className="text-2xl font-bold mb-6 flex items-center text-green-800">
              {editingId ? (
                <>
                  <FiEdit2 className="mr-2 text-green-600" /> Edit Vegetable
                </>
              ) : (
                <>
                  <FiPlus className="mr-2 text-green-600" /> Add New Vegetable
                </>
              )}
            </h2>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2 text-green-700">Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Vegetable Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-green-200 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-green-700">Category</label>
                <input type="text"name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-green-200 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
                  required />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-green-700">Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-green-200 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-green-700">Quantity</label>
                <input
                  type="number"
                  min="0"
                  name="quantity"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-green-200 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-green-700">Image</label>
                <div className="relative">
                  <input
                    type="file"
                    name="img"
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl border border-green-200 opacity-0 absolute z-10 cursor-pointer h-12"
                    accept="image/*"
                  />
                  <div className="w-full p-3 rounded-xl border border-green-200 flex items-center justify-between bg-white h-12">
                    <span className="truncate mr-2 text-sm">
                      {formData.img ? formData.img.name : "Choose an image..."}
                    </span>
                    <FiUpload className="text-green-600" />
                  </div>
                </div>
                {currentImage && (
                  <div className="mt-2">
                    <p className="text-xs text-green-600 mb-1">Current Image:</p>
                    <img src={currentImage} alt="Current" className="h-12 w-12 object-cover rounded-lg" />
                  </div>
                )}
              </div>
              
              <div className="md:col-span-2 lg:col-span-3">
                <label className="block text-sm font-medium mb-2 text-green-700">Description</label>
                <textarea
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full p-3 rounded-xl border border-green-200 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
                  required
                />
              </div>
              
              <div className="md:col-span-2 lg:col-span-3 flex justify-end space-x-3 mt-4">
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-6 py-3 bg-gray-400 text-white rounded-xl hover:bg-gray-500 transition-colors flex items-center shadow-sm"
                  >
                    <FiX className="mr-2" /> Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all transform hover:scale-105 flex items-center shadow-md"
                >
                  {editingId ? (
                    <>
                      <FiCheck className="mr-2" /> Update Vegetable
                    </>
                  ) : (
                    <>
                      <FiPlus className="mr-2" /> Add Vegetable
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Vegetables Table */}
        <section className="mb-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-green-800">Vegetables Inventory</h2>
            <p className="text-green-600">{vegs.length} items in stock</p>
          </div>
          
          <div className="rounded-2xl shadow-lg overflow-hidden bg-white border border-green-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-green-50 text-left">
                    <th className="p-4 font-semibold text-green-700">Image</th>
                    <th className="p-4 font-semibold text-green-700">Name</th>
                    <th className="p-4 font-semibold text-green-700">Category</th>
                    <th className="p-4 font-semibold text-green-700">Price</th>
                    <th className="p-4 font-semibold text-green-700">Quantity</th>
                    <th className="p-4 font-semibold text-green-700">Status</th>
                    <th className="p-4 font-semibold text-green-700 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vegs.map((veg, index) => (
                    <tr 
                      key={veg._id} 
                      className={`border-t border-green-100 transition-all duration-300 hover:bg-green-50 ${index % 2 === 0 ? 'bg-white' : 'bg-green-50/30'}`}
                    >
                      <td className="p-4">
                        {veg.img && (
                          <div className="w-16 h-16 rounded-lg overflow-hidden shadow-md border border-green-200">
                            <img 
                              src={`${uploadsURL}${veg.img}`} 
                              alt={veg.name} 
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                            />
                          </div>
                        )}
                      </td>
                      <td className="p-4 font-medium text-green-900">{veg.name}</td>
                      <td className="p-4">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                          {veg.category}
                        </span>
                      </td>
                      <td className="p-4 font-semibold text-green-800">${veg.price}</td>
                      <td className="p-4">{veg.quantity}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${veg.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {veg.quantity > 0 ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center space-x-2">
                          <button
                            onClick={() => handleEdit(veg)}
                            className="p-2.5 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors transform hover:scale-110 shadow-sm"
                            title="Edit"
                          >
                            <FiEdit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(veg._id)}
                            className="p-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors transform hover:scale-110 shadow-sm"
                            title="Delete"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {vegs.length === 0 && (
            <div className="text-center py-16 rounded-2xl mt-6 bg-white shadow-lg border border-green-100">
              <div className="text-5xl mb-4">🥬</div>
              <h3 className="text-xl font-semibold mb-2 text-green-800">No vegetables in inventory</h3>
              <p className="text-green-600">Add your first vegetable to get started</p>
              <button
                onClick={toggleFormVisibility}
                className="mt-4 px-5 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors inline-flex items-center"
              >
                <FiPlus className="mr-2" /> Add Vegetable
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Greenvegtable;