import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [notification, setNotification] = useState(null);

  const statuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
  const statusColors = {
    pending: "bg-gradient-to-r from-yellow-400 to-yellow-500",
    confirmed: "bg-gradient-to-r from-blue-400 to-blue-600",
    shipped: "bg-gradient-to-r from-purple-400 to-purple-600",
    delivered: "bg-gradient-to-r from-green-400 to-green-600",
    cancelled: "bg-gradient-to-r from-red-400 to-red-600",
  };

  const statusIcons = {
    pending: "⏳",
    confirmed: "✅",
    shipped: "🚚",
    delivered: "📦",
    cancelled: "❌",
  };

  // Show notification
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://difasho-backend-1.onrender.com/api/orders");
      setOrders(res.data);
    } catch (err) {
      setError(err.message);
      showNotification("Failed to load orders", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const updateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`https://difasho-backend-1.onrender.com/api/orders/${orderId}`, {
        status: newStatus,
      });
      // Optimistic UI update
      setOrders(orders.map(order => 
        order._id === orderId ? {...order, status: newStatus} : order
      ));
      showNotification(`Order status updated to ${newStatus}`);
    } catch (err) {
      alert("Error updating status: " + err.message);
      fetchOrders(); // Refresh if error
    }
  };

  // Safe function to get customer name
  const getCustomerName = (order) => {
    return order.customer?.name || "Unknown Customer";
  };

  // Safe function to get delivery location
  const getDeliveryLocation = (order) => {
    return order.deliveryLocation || "Unknown Location";
  };

  // Safe function to get order ID
  const getOrderId = (order) => {
    return order._id || "";
  };

  // Filter orders based on status and search term
  const filteredOrders = orders.filter(order => {
    const matchesStatus = filter === "all" || order.status === filter;
    
    // Safely check search criteria with fallbacks
    const customerName = getCustomerName(order).toLowerCase();
    const deliveryLocation = getDeliveryLocation(order).toLowerCase();
    const orderId = getOrderId(order).toLowerCase();
    const searchTermLower = searchTerm.toLowerCase();
    
    const matchesSearch = customerName.includes(searchTermLower) ||
                         deliveryLocation.includes(searchTermLower) ||
                         orderId.includes(searchTermLower);
    
    return matchesStatus && matchesSearch;
  });

  if (loading) return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="flex flex-col items-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
        ></motion.div>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-gray-600 font-medium"
        >
          Loading your orders...
        </motion.p>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-2xl shadow-xl border border-red-100 max-w-md w-full mx-4"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Connection Error</h3>
          <p className="text-gray-600 mb-4">We couldn't load your orders. Please check your connection and try again.</p>
          <button 
          onClick={fetchOrders}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300"
        >
          Try Again
        </button>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 md:p-8">
      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-xl shadow-lg ${
              notification.type === "error" 
                ? "bg-red-500 text-white" 
                : "bg-gradient-to-r from-green-500 to-teal-600 text-white"
            }`}
          >
            <div className="flex items-center">
              <span className="mr-2">{notification.type === "error" ? "❌" : "✅"}</span>
              {notification.message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Order Management
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Manage all customer orders with this beautiful interface. Update statuses, track deliveries, and keep your customers happy.
        </p>
      </motion.div>

      {/* Filters and Search */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-sm p-6 mb-8 border border-white/50"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter("all")}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                filter === "all" 
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg" 
                  : "bg-white text-gray-700 shadow-md hover:shadow-lg"
              }`}
            >
              All Orders
            </motion.button>
            {statuses.map(status => (
              <motion.button
                key={status}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(status)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium capitalize transition-all flex items-center ${
                  filter === status 
                    ? "text-white shadow-lg " + statusColors[status]
                    : "bg-white text-gray-700 shadow-md hover:shadow-lg"
                }`}
              >
                <span className="mr-2">{statusIcons[status]}</span> {status}
              </motion.button>
            ))}
          </div>
          
          <div className="relative">
            <motion.div 
              whileFocus={{ scale: 1.02 }}
              className="relative"
            >
              <input
                type="text"
                placeholder="Search orders by name, location, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-80 pl-12 pr-4 py-3 bg-white/80 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md"
              />
              <svg className="w-5 h-5 absolute left-4 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats Summary */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
      >
        {statuses.map(status => (
          <motion.div 
            key={status}
            whileHover={{ y: -5 }}
            className={`p-4 rounded-2xl shadow-md text-white text-center ${statusColors[status]}`}
          >
            <div className="text-2xl font-bold">
              {orders.filter(order => order.status === status).length}
            </div>
            <div className="text-sm capitalize mt-1">{status}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order._id || index}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md overflow-hidden border border-white/50 hover:shadow-xl transition-all duration-300"
            >
              {/* Order Header */}
              <div className="p-5 border-b border-gray-100/50 flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-800 text-lg">{getCustomerName(order)}</h3>
                  <p className="text-sm text-gray-500 mt-1">Order ID: {order._id ? order._id.slice(-8) : "N/A"}</p>
                  <p className="text-sm text-gray-500">{order.createdAt ? new Date(order.createdAt).toLocaleString() : "Unknown date"}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium text-white ${statusColors[order.status] || "bg-gray-500"}`}>
                    {statusIcons[order.status] || "❓"} {order.status ? order.status.charAt(0).toUpperCase() + order.status.slice(1) : "Unknown"}
                  </span>
                  <motion.button 
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedOrder(selectedOrder?._id === order._id ? null : order)}
                    className="p-2 rounded-full hover:bg-gray-100/50 transition-colors"
                  >
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </motion.button>
                </div>
              </div>
              
              {/* Order Summary */}
              <div className="p-5 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="font-bold text-xl text-gray-800">${order.total || "0.00"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Delivery Location</p>
                  <p className="font-medium text-gray-800">{getDeliveryLocation(order)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Delivery Method</p>
                  <p className="font-medium text-gray-800">{order.items && order.items[0]?.deliveryMethod || "Standard"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Items</p>
                  <p className="font-medium text-gray-800">{order.items ? order.items.length : 0} product(s)</p>
                </div>
              </div>
              
              {/* Expanded Order Details */}
              <AnimatePresence>
                {selectedOrder?._id === order._id && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-gray-100/50 p-5 bg-gray-50/50"
                  >
                    <h4 className="font-medium text-gray-700 mb-3 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                      </svg>
                      Order Items
                    </h4>
                    <div className="space-y-3">
                      {order.items && order.items.map((item, idx) => (
                        <motion.div 
                          key={item.productId || idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center p-3 bg-white rounded-xl shadow-xs border border-white"
                        >
                          <motion.img
                            whileHover={{ scale: 1.1 }}
                            src={item.img ? `https://difasho-backend-1.onrender.com/uploads/${item.img}` : "/placeholder-image.jpg"}
                            alt={item.name || "Product"}
                            className="w-16 h-16 object-cover rounded-lg shadow-md"
                            onError={(e) => {
                              e.target.src = "/placeholder-image.jpg";
                            }}
                          />
                          <div className="ml-4 flex-1">
                            <h5 className="font-medium text-gray-800">{item.name || "Unnamed Product"}</h5>
                            <p className="text-sm text-gray-600">Quantity: {item.quantity || 0}</p>
                            <p className="text-sm text-gray-600">Delivery: {item.deliveryMethod || "Standard"}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <motion.select
                        whileFocus={{ scale: 1.02 }}
                        value={order.status || "pending"}
                        onChange={(e) => updateStatus(order._id, e.target.value)}
                        className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {statusIcons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </motion.select>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={async () => {
                          if (window.confirm("Are you sure you want to delete this order?")) {
                            try {
                              await axios.delete(`https://difasho-backend-1.onrender.com/api/orders/${order._id}`);
                              setOrders(orders.filter(o => o._id !== order._id));
                              setSelectedOrder(null);
                              showNotification("Order deleted successfully");
                            } catch (err) {
                              alert("Error deleting order: " + err.message);
                            }
                          }
                        }}
                        className="px-4 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 flex items-center"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                        Delete Order
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredOrders.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="col-span-full text-center py-16 bg-white/80 backdrop-blur-lg rounded-2xl shadow-md border border-white/50"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <svg className="w-24 h-24 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            </motion.div>
            <h3 className="mt-6 text-2xl font-medium text-gray-900">No orders found</h3>
            <p className="mt-2 text-gray-500 max-w-md mx-auto">
              {searchTerm || filter !== "all" 
                ? "Try changing your search or filter criteria" 
                : "You don't have any orders yet. New orders will appear here."}
            </p>
            {(searchTerm || filter !== "all") && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchTerm("");
                  setFilter("all");
                }}
                className="mt-4 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300"
              >
                Clear Filters
              </motion.button>
            )}
          </motion.div>
        )}
      </div>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={fetchOrders}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-xl flex items-center justify-center z-10"
        aria-label="Refresh orders"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
        </svg>
      </motion.button>
    </div>
  );
};

export default Orders;