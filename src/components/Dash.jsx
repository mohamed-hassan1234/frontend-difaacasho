import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const Dash = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get("https://difasho-backend-1.onrender.com/api/dashboard");
        setDashboardData(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const cardHoverVariants = {
    rest: { 
      scale: 1,
      boxShadow: "0px 0px 0px rgba(0,0,0,0.1)"
    },
    hover: { 
      scale: 1.02,
      boxShadow: "0px 10px 30px rgba(0,0,0,0.15)",
      transition: {
        type: "spring",
        stiffness: 300
      }
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-900 to-purple-800">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="text-white text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"
        />
        <p className="text-xl font-semibold">Loading Dashboard...</p>
      </motion.div>
    </div>
  );
  
  if (error) return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-100 to-red-200">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-red-700 text-center p-8 bg-white rounded-xl shadow-2xl"
      >
        <div className="text-5xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
        <p>{error}</p>
      </motion.div>
    </div>
  );

  // Check if dashboardData exists before destructuring
  if (!dashboardData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
        <div className="text-center p-8 bg-white rounded-xl shadow-2xl">
          <div className="text-5xl mb-4">📊</div>
          <h2 className="text-2xl font-bold mb-2">No Data Available</h2>
          <p>Unable to load dashboard data</p>
        </div>
      </div>
    );
  }

  // Safely destructure with fallback values
  const { 
    categories = {}, 
    totalItems = 0, 
    totalStockValue = 0, 
    lowStock = [], 
    totalRevenue = 0 
  } = dashboardData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4 md:p-8">
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
          Inventory Dashboard
        </h1>
        <p className="text-gray-600 mt-2">Complete overview of your inventory and sales</p>
      </motion.div>

      {/* Overall Stats */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        <motion.div 
          variants={itemVariants}
          whileHover="hover"
          initial="rest"
          animate="rest"
          variants={cardHoverVariants}
          className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
        >
          <div className="flex items-center">
            <motion.div 
              className="p-3 rounded-xl bg-blue-100 text-blue-600 mr-4"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </motion.div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500">Total Items</h2>
              <p className="text-2xl font-bold text-gray-800">{totalItems}</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover="hover"
          initial="rest"
          animate="rest"
          variants={cardHoverVariants}
          className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
        >
          <div className="flex items-center">
            <motion.div 
              className="p-3 rounded-xl bg-green-100 text-green-600 mr-4"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </motion.div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500">Stock Value</h2>
              <p className="text-2xl font-bold text-gray-800">${totalStockValue?.toFixed?.(2) || "0.00"}</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover="hover"
          initial="rest"
          animate="rest"
          variants={cardHoverVariants}
          className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
        >
          <div className="flex items-center">
            <motion.div 
              className="p-3 rounded-xl bg-purple-100 text-purple-600 mr-4"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </motion.div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500">Total Revenue</h2>
              <p className="text-2xl font-bold text-gray-800">${totalRevenue?.toFixed?.(2) || "0.00"}</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover="hover"
          initial="rest"
          animate="rest"
          variants={cardHoverVariants}
          className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
        >
          <div className="flex items-center">
            <motion.div 
              className="p-3 rounded-xl bg-red-100 text-red-600 mr-4"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </motion.div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500">Low Stock Items</h2>
              <p className="text-2xl font-bold text-gray-800">{lowStock.length}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Categories Section */}
        <div className="lg:col-span-2">
          <motion.h2 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-bold mb-6 text-gray-800"
          >
            Categories Overview
          </motion.h2>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {Object.entries(categories).map(([categoryName, category], idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 cursor-pointer"
                onClick={() => setActiveCategory(activeCategory === categoryName ? null : categoryName)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold capitalize text-gray-800">{categoryName}</h3>
                  <motion.div
                    animate={{ rotate: activeCategory === categoryName ? 180 : 0 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </motion.div>
                </div>
                
                <div className="flex justify-between mt-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Items</p>
                    <p className="text-lg font-semibold">{category.totalQuantity || 0}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Value</p>
                    <p className="text-lg font-semibold">${(category.totalValue?.toFixed?.(2) || "0.00")}</p>
                  </div>
                </div>
                
                <AnimatePresence>
                  {activeCategory === categoryName && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="border-t pt-4">
                        <h4 className="font-medium text-gray-700 mb-2">Items in this category:</h4>
                        <ul className="space-y-2">
                          {(category.items || []).map((item, index) => (
                            <motion.li 
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex justify-between p-2 bg-gray-50 rounded-lg"
                            >
                              <span className="font-medium">{item.name}</span>
                              <span>${item.price || 0} × {item.quantity || 0} = <b>${(item.total?.toFixed?.(2) || "0.00")}</b></span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Low Stock Section */}
        <div>
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Stock Alerts</h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              {lowStock.length === 0 ? (
                <motion.div 
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0] 
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-5xl mb-4"
                  >
                    🎉
                  </motion.div>
                  <h3 className="text-xl font-semibold text-green-600 mb-2">Well Done!</h3>
                  <p className="text-gray-600">All products have sufficient stock levels</p>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-red-100 rounded-lg text-red-600 mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-red-600">Low Stock Alert</h3>
                  </div>
                  
                  <motion.div className="space-y-4">
                    {lowStock.map((item, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 5 }}
                        className="p-4 bg-red-50 border border-red-100 rounded-xl flex justify-between items-center"
                      >
                        <div>
                          <p className="font-medium text-red-800">{item.name}</p>
                          <p className="text-sm text-red-600">Only {item.quantity || 0} left in stock</p>
                        </div>
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-2xl"
                        >
                          ⚠️
                        </motion.div>
                      </motion.div>
                    ))}
                  </motion.div>
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dash;