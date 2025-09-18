import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  updateCartItemQuantity,
  updateCartItemDelivery,
  clearCart,
} from "../redux/reducer/userSlice";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-dom-confetti";

const Cart = () => {
  const dispatch = useDispatch();
  const { cart, isAuthenticated, user: userFromState } = useSelector((state) => state.user);

  const [userData, setUserData] = useState({ name: "", email: "", phone: "" });
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [confetti, setConfetti] = useState(false);

  // Confetti configuration
  const confettiConfig = {
    angle: 90,
    spread: 360,
    startVelocity: 40,
    elementCount: 70,
    dragFriction: 0.12,
    duration: 3000,
    stagger: 3,
    width: "10px",
    height: "10px",
    perspective: "500px",
    colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"]
  };

  // Load user info
  useEffect(() => {
    let storedUser = null;
    
    if (isAuthenticated && userFromState) {
      storedUser = userFromState;
    } else {
      try {
        const userFromStorage = localStorage.getItem("user");
        if (userFromStorage) {
          storedUser = JSON.parse(userFromStorage);
        }
      } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
      }
    }
    
    if (storedUser) {
      setUserData({
        name: storedUser.name || "",
        email: storedUser.email || "",
        phone: storedUser.phone || "",
      });
    }
  }, [isAuthenticated, userFromState]);

  // Helper function to safely convert to number and format
  const safePrice = (price) => {
    const num = typeof price === 'number' ? price : parseFloat(price) || 0;
    return num.toFixed(2);
  };

  // Calculate prices with $0.20 delivery fee per product
  const subtotal = cart.reduce((sum, item) => {
    const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
    return sum + price * item.quantity;
  }, 0);
  
  const deliveryFee = cart.reduce(
    (sum, item) => sum + (item.deliveryMethod === "delivery" ? 0.2 * item.quantity : 0),
    0
  );
  
  const total = subtotal + deliveryFee;

  const handleQuantityChange = (id, newQuantity) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;

    const maxQty = item.maxQuantity || 10;

    if (newQuantity <= 0) {
      dispatch(removeFromCart(id));
    } else if (newQuantity <= maxQty) {
      dispatch(updateCartItemQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleDeliveryChange = (id, method) => {
    dispatch(updateCartItemDelivery({ id, deliveryMethod: method }));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    const hasDeliveryItems = cart.some((item) => item.deliveryMethod === "delivery");
    if (hasDeliveryItems && !deliveryLocation.trim()) {
      return alert("Please enter delivery location");
    }

    setIsCheckingOut(true);
    
    const orderData = {
      customer: userData,
      items: cart.map((item) => ({
        productId: item.id,
        productType: item.productType,
        name: item.name,
        img: item.img,
        price: typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0,
        quantity: item.quantity,
        deliveryMethod: item.deliveryMethod,
      })),
      deliveryLocation: hasDeliveryItems ? deliveryLocation : "",
    };

    try {
      // Simulate a brief loading period for better UX
      await new Promise(resolve => setTimeout(resolve, 2000));
      await axios.post("https://difasho-backend-1.onrender.com/api/orders", orderData);
      
      setIsCheckingOut(false);
      setOrderSuccess(true);
      setConfetti(true);
      
      // Reset after success
      setTimeout(() => {
        dispatch(clearCart());
        setDeliveryLocation("");
        setOrderSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Order error:", err.response?.data || err.message);
      alert("Failed to place order");
      setIsCheckingOut(false);
    }
  };

  // Animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: -100, transition: { duration: 0.3 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header with animation */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Your Shopping Cart
          </h2>
          <p className="text-gray-600 mt-2">Review and manage your items</p>
        </motion.div>

        {/* Confetti effect */}
        <div className="fixed top-0 left-1/2 transform -translate-x-1/2 z-50">
          <Confetti active={confetti} config={confettiConfig} />
        </div>

        {/* Customer Info */}
        {isAuthenticated && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
          >
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Customer Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium">{userData.name}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{userData.email}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium">{userData.phone}</p>
              </div>
            </div>
          </motion.div>
        )}

        {cart.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 bg-white rounded-2xl shadow-lg"
          >
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-2xl font-semibold text-gray-700">Your cart is empty</h3>
            <p className="text-gray-500 mt-2">Add some products to get started</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-full font-medium"
              onClick={() => window.history.back()}
            >
              Continue Shopping
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <AnimatePresence>
              {cart.map((item) => {
                const maxQty = item.maxQuantity || 10;
                const disablePlus = item.quantity >= maxQty;
                const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
                const itemDeliveryFee = item.deliveryMethod === "delivery" ? 0.2 * item.quantity : 0;
                const itemTotal = (price * item.quantity) + itemDeliveryFee;

                return (
                  <motion.div
                    key={item.id}
                    variants={itemVariants}
                    exit="exit"
                    className="flex flex-col md:flex-row items-center justify-between p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
                  >
                    {/* Product Info */}
                    <div className="flex items-center space-x-4 mb-4 md:mb-0 flex-1">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        src={`https://difasho-backend-1.onrender.com/uploads/${item.img}`}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-xl shadow-md"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <p className="text-blue-600 font-medium">${safePrice(item.price)}</p>
                        
                        {/* Delivery Options */}
                        <div className="mt-3 flex flex-wrap gap-3">
                          <motion.label 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-gray-300 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name={`delivery-${item.id}`}
                              checked={item.deliveryMethod === "pickup"}
                              onChange={() => handleDeliveryChange(item.id, "pickup")}
                              className="hidden"
                            />
                            <div className={`w-4 h-4 rounded-full border-2 ${item.deliveryMethod === "pickup" ? "border-blue-500 bg-blue-500" : "border-gray-400"}`}></div>
                            <span className="text-sm">Pickup</span>
                          </motion.label>
                          
                          <motion.label 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-gray-300 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name={`delivery-${item.id}`}
                              checked={item.deliveryMethod === "delivery"}
                              onChange={() => handleDeliveryChange(item.id, "delivery")}
                              className="hidden"
                            />
                            <div className={`w-4 h-4 rounded-full border-2 ${item.deliveryMethod === "delivery" ? "border-blue-500 bg-blue-500" : "border-gray-400"}`}></div>
                            <span className="text-sm">Delivery (+$0.20/item)</span>
                          </motion.label>
                        </div>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 bg-gray-100 rounded-full p-1">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="w-8 h-8 bg-white rounded-full shadow-sm flex items-center justify-center text-lg font-medium"
                        >
                          -
                        </motion.button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <motion.button
                          whileHover={{ scale: disablePlus ? 1 : 1.1 }}
                          whileTap={{ scale: disablePlus ? 1 : 0.9 }}
                          onClick={() => !disablePlus && handleQuantityChange(item.id, item.quantity + 1)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-lg font-medium ${
                            disablePlus ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-white shadow-sm"
                          }`}
                          disabled={disablePlus}
                        >
                          +
                        </motion.button>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </motion.button>
                      
                      <div className="text-right min-w-[80px]">
                        <div className="font-semibold text-lg">${itemTotal.toFixed(2)}</div>
                        {itemDeliveryFee > 0 && (
                          <div className="text-xs text-gray-500">incl. ${itemDeliveryFee.toFixed(2)} delivery</div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Delivery Location */}
            {cart.some((item) => item.deliveryMethod === "delivery") && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Delivery Information</h3>
                <div className="relative">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <input
                    type="text"
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    placeholder="Enter delivery address"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </motion.div>
            )}

            {/* Login Prompt */}
            {!isAuthenticated && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-yellow-50 border border-yellow-200 rounded-2xl shadow-lg"
              >
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-yellow-700">
                    Please <a href="/login" className="font-semibold underline">login</a> to complete your purchase.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Order Summary */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100 sticky bottom-6"
            >
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                
                {deliveryFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-medium">${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-blue-600">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Cart Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => dispatch(clearCart())}
                  className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium flex items-center justify-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Clear Cart
                </motion.button>
                
                <motion.button
                  whileHover={isAuthenticated ? { scale: 1.02 } : {}}
                  whileTap={isAuthenticated ? { scale: 0.98 } : {}}
                  onClick={handleCheckout}
                  disabled={!isAuthenticated || isCheckingOut}
                  className={`px-6 py-3 rounded-lg font-medium flex-1 flex items-center justify-center ${
                    isAuthenticated 
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg" 
                      : "bg-gray-400 text-gray-700 cursor-not-allowed"
                  }`}
                >
                  {isCheckingOut ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : orderSuccess ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Order Successful!
                    </>
                  ) : isAuthenticated ? (
                    "Checkout Now"
                  ) : (
                    "Login to Checkout"
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {orderSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Order Confirmed!</h3>
              <p className="text-gray-600 mb-6">Your order has been successfully placed. Thank you for your purchase!</p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setOrderSuccess(false)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium"
              >
                Continue Shopping
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cart;