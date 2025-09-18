import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const Status = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useSelector((state) => state.user);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const { data } = await axios.get(`https://difasho-backend-1.onrender.com/api/orders/user/${user.email}`, config);

        setTimeout(() => {
          setOrders(data);
          setLoading(false);
        }, 1200);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching orders');
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'from-emerald-400 to-green-500';
      case 'shipped': return 'from-blue-400 to-cyan-500';
      case 'confirmed': return 'from-amber-400 to-yellow-500';
      case 'cancelled': return 'from-rose-400 to-red-500';
      case 'pending': return 'from-purple-400 to-indigo-500';
      default: return 'from-gray-400 to-slate-500';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered': return '🎁';
      case 'shipped': return '🚚';
      case 'confirmed': return '✅';
      case 'cancelled': return '❌';
      case 'pending': return '⏳';
      default: return '📦';
    }
  };

  const getProgressValue = (status) => {
    switch (status) {
      case 'pending': return 25;
      case 'shipped': return 50;
      case 'delivered': return 75;
      case 'confirmed': return 100;
      case 'cancelled': return 0;
      default: return 25;
    }
  };

  const getStatusDescription = (status) => {
    switch (status) {
      case 'pending': return 'Order just placed and being processed';
      case 'shipped': return 'Order is on the way to you';
      case 'delivered': return 'Order successfully delivered';
      case 'confirmed': return 'Order completed and confirmed';
      case 'cancelled': return 'Order has been cancelled';
      default: return 'Order processing';
    }
  };

  const getStatusStep = (status) => {
    switch (status) {
      case 'pending': return 1;
      case 'shipped': return 2;
      case 'delivered': return 3;
      case 'confirmed': return 4;
      case 'cancelled': return 0;
      default: return 1;
    }
  };

  // Filter orders based on status and search term
  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter;
    const matchesSearch = order._id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         order.items.some(item => 
                           item.name.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    return matchesFilter && matchesSearch;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="w-20 h-20 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full shadow-lg shadow-cyan-400/50"></div>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white mt-6 text-center font-medium"
          >
            Loading your orders...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-900/50 border border-red-700 text-red-200 px-6 py-4 rounded-2xl max-w-md mx-auto mt-8 shadow-lg backdrop-blur-sm"
      >
        <div className="flex items-center">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          {error}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-purple-500/10 to-indigo-500/10"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [1, 1 + Math.random() * 0.5],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <motion.div 
        ref={containerRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto relative z-10"
      >
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Order Dashboard
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Track your orders in real-time with our beautiful visualization system
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-center mb-8 p-6 bg-gray-800/50 backdrop-blur-md rounded-2xl border border-gray-700/30 shadow-xl"
        >
          <div className="flex flex-wrap gap-2 mb-4 md:mb-0">
            {['all', 'pending', 'shipped', 'delivered', 'confirmed', 'cancelled'].map((status) => (
              <motion.button
                key={status}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  filter === status 
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg' 
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700/70'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </motion.button>
            ))}
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search orders or products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-700/50 text-white rounded-full border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </motion.div>
        
        {filteredOrders.length === 0 ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center py-20 bg-gray-800/40 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-700/30"
          >
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <svg className="w-28 h-28 mx-auto text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
            </motion.div>
            <p className="text-2xl text-gray-400 mt-6 font-light">
              {orders.length === 0 ? "You haven't placed any orders yet." : "No orders match your filters."}
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl shadow-lg font-medium text-lg"
            >
              Start Shopping
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredOrders.map((order, index) => (
              <motion.div 
                key={order._id}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.3)" }}
                className="bg-gray-800/40 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-gray-700/30 relative group"
                onClick={() => setSelectedOrder(selectedOrder?._id === order._id ? null : order)}
              >
                {/* Background gradient based on status */}
                <div className={`absolute inset-0 bg-gradient-to-br opacity-10 ${getStatusColor(order.status)} pointer-events-none`}></div>
                
                {/* Glow effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${getStatusColor(order.status)} opacity-0 group-hover:opacity-20 blur transition duration-1000 group-hover:duration-200`}></div>
                
                <div className="p-6 relative">
                  {/* Order header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-white">Order #{order._id.slice(-8).toUpperCase()}</h2>
                      <p className="text-gray-400 text-sm mt-1">
                        {new Date(order.createdAt).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                    <motion.div 
                      className="flex flex-col items-end"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className={`px-4 py-2 rounded-full text-sm font-medium text-white bg-gradient-to-r ${getStatusColor(order.status)} flex items-center gap-2 shadow-md`}>
                        <span className="text-lg">{getStatusIcon(order.status)}</span>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <p className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mt-2">
                        ${order.total.toFixed(2)}
                      </p>
                    </motion.div>
                  </div>
                  
                  {/* Visual progress timeline */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold text-white">Order Journey</h3>
                      <span className="text-cyan-400 font-bold">{getProgressValue(order.status)}%</span>
                    </div>
                    
                    <div className="text-sm text-gray-400 mb-4 italic">
                      {getStatusDescription(order.status)}
                    </div>
                    
                    {/* Timeline visualization */}
                    <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden shadow-inner mb-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${getProgressValue(order.status)}%` }}
                        transition={{ duration: 1.5, delay: 0.5, type: "spring" }}
                        className={`h-full bg-gradient-to-r ${getStatusColor(order.status)} relative`}
                      >
                        <motion.div
                          className="absolute top-0 left-0 w-16 h-full bg-white opacity-40"
                          animate={{ x: ["0%", "300%", "0%"] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                        />
                      </motion.div>
                    </div>
                    
                    {/* Status steps */}
                    <div className="flex justify-between mt-4 relative">
                      {['Pending', 'Shipped', 'Delivered', 'Confirmed'].map((step, index) => (
                        <div key={index} className="flex flex-col items-center relative z-10">
                          <motion.div 
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg ${
                              getStatusStep(order.status) > index 
                                ? 'bg-gradient-to-br from-green-400 to-emerald-500' 
                                : getStatusStep(order.status) === index 
                                  ? 'bg-gradient-to-br from-amber-400 to-yellow-500 animate-pulse' 
                                  : 'bg-gray-700'
                            }`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: index * 0.2 + 0.5 }}
                          >
                            {getStatusStep(order.status) > index ? '✓' : index + 1}
                          </motion.div>
                          <span className={`text-xs mt-1 font-medium ${
                            getStatusStep(order.status) >= index ? 'text-white' : 'text-gray-500'
                          }`}>
                            {step}
                          </span>
                        </div>
                      ))}
                      
                      {/* Connecting line */}
                      <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-700 -z-1"></div>
                    </div>
                  </div>
                  
                  {/* Order items preview */}
                  <motion.div 
                    className="border-t border-gray-700 pt-4 mt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <h3 className="font-medium text-gray-300 mb-3 flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                      </svg>
                      Items ({order.items.length})
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {order.items.slice(0, 2).map((item, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 * idx }}
                          className="flex items-center space-x-3 p-3 bg-gray-700/50 rounded-xl border border-gray-600/30"
                          whileHover={{ x: 5, backgroundColor: 'rgba(55, 65, 81, 0.5)' }}
                        >
                          <motion.img 
                            src={`https://difasho-backend-1.onrender.com/uploads/${item.img}`}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded-lg shadow-sm"
                            whileHover={{ scale: 1.1, rotate: 2 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-white text-sm truncate">{item.name}</p>
                            <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                          </div>
                        </motion.div>
                      ))}
                      {order.items.length > 2 && (
                        <motion.div 
                          className="flex items-center justify-center p-3 bg-gray-700/50 rounded-xl border border-gray-600/30 text-gray-400 text-sm"
                          whileHover={{ scale: 1.05 }}
                        >
                          +{order.items.length - 2} more items
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                  
                  {/* Delivery info */}
                  {order.deliveryLocation && (
                    <motion.div 
                      className="mt-4 pt-4 border-t border-gray-700"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                    >
                      <p className="text-sm text-gray-400 flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                        <span className="font-medium text-white">Delivery to:</span> {order.deliveryLocation}
                      </p>
                    </motion.div>
                  )}
                  
                  {/* View details button */}
                  <motion.div 
                    className="mt-6 pt-4 border-t border-gray-700 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                  >
                    <motion.button
                      whileHover={{ scale: 1.03, backgroundColor: "rgba(99, 102, 241, 0.1)" }}
                      whileTap={{ scale: 0.97 }}
                      className="text-indigo-400 text-sm font-medium px-4 py-2 rounded-lg"
                    >
                      {selectedOrder?._id === order._id ? 'Hide Details' : 'View Order Details'}
                    </motion.button>
                  </motion.div>
                </div>
                
                {/* Celebration for confirmed orders */}
                <AnimatePresence>
                  {order.status === 'confirmed' && (
                    <motion.div 
                      className="absolute inset-0 pointer-events-none overflow-hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {[...Array(20)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute text-2xl"
                          initial={{ 
                            scale: 0,
                            rotate: 0,
                            y: 0,
                            x: Math.random() * 100 - 50 + '%',
                            opacity: 0
                          }}
                          animate={{ 
                            scale: [0, 1, 0.8],
                            rotate: Math.random() * 360,
                            y: Math.random() * 100 + 100 + '%',
                            x: Math.random() * 100 - 50 + '%',
                            opacity: [0, 1, 0]
                          }}
                          transition={{ 
                            duration: 1.5,
                            delay: i * 0.05,
                            repeat: Infinity,
                            repeatDelay: 5
                          }}
                        >
                          {['🎉', '🎊', '✅', '🎁', '✨'][i % 5]}
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Hover glow effect */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${getStatusColor(order.status)} opacity-0 transition-opacity duration-300 pointer-events-none group-hover:opacity-10`}></div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
      
      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700/50"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white">Order Details</h2>
                    <p className="text-gray-400">#{selectedOrder._id.slice(-8).toUpperCase()}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedOrder(null)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                  </button>
                </div>
                
                <div className="space-y-6">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-xl border border-gray-600/30">
                      <img 
                        src={`https://difasho-backend-1.onrender.com/uploads/${item.img}`}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg shadow-md"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-white">{item.name}</p>
                        <p className="text-sm text-gray-400">Quantity: {item.quantity}</p>
                        <p className="text-sm text-gray-400">Delivery: {item.deliveryMethod}</p>
                        <p className="text-sm text-gray-400">Price: ${item.price} each</p>
                      </div>
                      <p className="font-medium text-white">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <div className="flex justify-between items-center">
                    <p className="text-lg font-semibold text-white">Total</p>
                    <p className="text-2xl font-bold text-emerald-400">${selectedOrder.total.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Status;