import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/reducer/userSlice';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header1';
import { motion, AnimatePresence } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [showSelectionPanel, setShowSelectionPanel] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart, isAuthenticated } = useSelector((state) => state.user);
  const selectionPanelRef = useRef(null);

  // Countries based on your description
  const countries = [
    { id: 'somalia', name: 'Somalia', color: 'bg-blue-100', borderColor: 'border-blue-300', flag: '🇸🇴' },
    { id: 'turkey', name: 'Turkey', color: 'bg-red-100', borderColor: 'border-red-300', flag: '🇹🇷' },
    { id: 'india', name: 'India', color: 'bg-orange-100', borderColor: 'border-orange-300', flag: '🇮🇳' },
    { id: 'china', name: 'China', color: 'bg-red-100', borderColor: 'border-red-300', flag: '🇨🇳' },
    { id: 'pakistan', name: 'Pakistan', color: 'bg-green-100', borderColor: 'border-green-300', flag: '🇵🇰' },
    { id: 'usa', name: 'USA', color: 'bg-blue-100', borderColor: 'border-blue-300', flag: '🇺🇸' },
    { id: 'spain', name: 'Spain', color: 'bg-red-100', borderColor: 'border-red-300', flag: '🇪🇸' },
    { id: 'italy', name: 'Italy', color: 'bg-green-100', borderColor: 'border-green-300', flag: '🇮🇹' }
  ];

  const categories = [
    { id: 'FreshFruit', name: 'Fresh Fruits', icon: '🍎' },
    { id: 'GreenVegetable', name: 'Vegetables', icon: '🥦' },
    { id: 'FreshTea', name: 'Fresh Teas', icon: '🍵' },
    { id: 'FreshDreadJuice', name: 'Fresh Dread Juices', icon: '🧃' },
    { id: 'FreshBread', name: 'Fresh Breads', icon: '🍞' }
  ];

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const endpoints = [
          { url: "https://difasho-backend-1.onrender.com/api/freshfruits", type: "FreshFruit" },
          { url: "https://difasho-backend-1.onrender.com/api/greenvegs", type: "GreenVegetable" },
          { url: "https://difasho-backend-1.onrender.com/api/freshteas", type: "FreshTea" },
          { url: "https://difasho-backend-1.onrender.com/api/freshdreadjuices", type: "FreshDreadJuice" },
          { url: "https://difasho-backend-1.onrender.com/api/freshbreads", type: "FreshBread" }
        ];

        const responses = await Promise.all(endpoints.map(ep => axios.get(ep.url)));
        const allProducts = responses.flatMap((res, i) =>
          res.data.map(p => ({
            ...p,
            productType: endpoints[i].type,
            // Extract country from description or assign randomly
            country: extractCountryFromDescription(p.description) || countries[Math.floor(Math.random() * countries.length)].id
          }))
        );

        setProducts(allProducts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  // Extract country from product description
  const extractCountryFromDescription = (description) => {
    if (!description) return null;
    const desc = description.toLowerCase();
    
    if (desc.includes('somalia') || desc.includes('somali')) return 'somalia';
    if (desc.includes('turkey') || desc.includes('turkish')) return 'turkey';
    if (desc.includes('india') || desc.includes('indian')) return 'india';
    if (desc.includes('china') || desc.includes('chinese')) return 'china';
    if (desc.includes('pakistan') || desc.includes('pakistani')) return 'pakistan';
    if (desc.includes('usa') || desc.includes('american')) return 'usa';
    if (desc.includes('spain') || desc.includes('spanish')) return 'spain';
    if (desc.includes('italy') || desc.includes('italian')) return 'italy';
    
    return null;
  };

  // Close selection panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectionPanelRef.current && !selectionPanelRef.current.contains(event.target)) {
        setShowSelectionPanel(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.productType);
      const matchesCountry = selectedCountries.length === 0 || selectedCountries.includes(product.country);

      return matchesSearch && matchesPrice && matchesCategory && matchesCountry;
    });
  }, [products, searchTerm, priceRange, selectedCategories, selectedCountries]);

  const productsByCategory = useMemo(() => {
    const grouped = {};
    filteredProducts.forEach(product => {
      if (!grouped[product.productType]) {
        grouped[product.productType] = [];
      }
      grouped[product.productType].push(product);
    });
    return grouped;
  }, [filteredProducts]);

  const toggleProductSelection = (product) => {
    if (selectedProducts.some(p => p.id === product._id)) {
      setSelectedProducts(selectedProducts.filter(p => p.id !== product._id));
    } else {
      setSelectedProducts([...selectedProducts, {
        id: product._id,
        productType: product.productType,
        name: product.name,
        price: product.price,
        img: product.img,
        quantity: 1,
        maxQuantity: product.quantity,
        country: product.country
      }]);
    }
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedProducts([]);
    } else {
      const availableProducts = filteredProducts.filter(p => 
        p.status !== "out of stock" && p.quantity > 0
      );
      setSelectedProducts(availableProducts.map(product => ({
        id: product._id,
        productType: product.productType,
        name: product.name,
        price: product.price,
        img: product.img,
        quantity: 1,
        maxQuantity: product.quantity,
        country: product.country
      })));
    }
    setSelectAll(!selectAll);
  };

  const addSelectedToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (selectedProducts.length === 0) {
      toast.info("Please select at least one product to add to cart");
      return;
    }

    // Check for duplicates and stock availability
    let hasError = false;
    selectedProducts.forEach(product => {
      const existingItem = cart.find(item => item.id === product.id);
      
      if (existingItem) {
        if (existingItem.quantity >= product.maxQuantity) {
          toast.error(`Cannot add more ${product.name} - exceeds available stock`);
          hasError = true;
          return;
        }
      }
    });

    if (hasError) return;

    // Add all selected products to cart
    selectedProducts.forEach(product => {
      dispatch(addToCart(product));
    });

    toast.success(`${selectedProducts.length} products added to cart!`);
    setSelectedProducts([]);
    setSelectAll(false);
    setShowSelectionPanel(false);
  };

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!product.productType) {
      toast.error("Product type missing!");
      return;
    }

    const existingItem = cart.find(item => item.id === product._id);

    if (existingItem) {
      if (existingItem.quantity >= product.quantity) {
        toast.error("You cannot add more than available stock!");
        return;
      }
    }

    dispatch(addToCart({
      id: product._id,
      productType: product.productType,
      name: product.name,
      price: product.price,
      img: product.img,
      quantity: 1,
      maxQuantity: product.quantity,
      country: product.country
    }));

    toast.success(`${product.name} added to cart!`);
  };

  const toggleCategory = (categoryId) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  const toggleCountry = (countryId) => {
    if (selectedCountries.includes(countryId)) {
      setSelectedCountries(selectedCountries.filter(id => id !== countryId));
    } else {
      setSelectedCountries([...selectedCountries, countryId]);
    }
  };

  const getCountryColor = (countryId) => {
    const country = countries.find(c => c.id === countryId);
    return country ? country.color : 'bg-gray-100';
  };

  const getCountryBorderColor = (countryId) => {
    const country = countries.find(c => c.id === countryId);
    return country ? country.borderColor : 'border-gray-300';
  };

  const getCountryName = (countryId) => {
    const country = countries.find(c => c.id === countryId);
    return country ? country.name : 'Unknown';
  };

  const getCountryFlag = (countryId) => {
    const country = countries.find(c => c.id === countryId);
    return country ? country.flag : '🏳';
  };

  const calculateTotal = () => {
    return selectedProducts.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
      <div className="flex flex-col items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500 mb-4"></div>
        <p className="text-green-700 font-medium">Loading amazing products...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
      <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-xl shadow-lg max-w-md">
        <h3 className="font-bold text-lg mb-2">Oops! Something went wrong</h3>
        <p>Error: {error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Header />
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 mt-32">
        {/* Selection Panel */}
        <AnimatePresence>
          {showSelectionPanel && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              ref={selectionPanelRef}
              className="fixed bottom-4 right-4 z-50 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
            >
              <div className="p-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold flex justify-between items-center">
                <span>Selected Products ({selectedProducts.length})</span>
                <button onClick={() => setShowSelectionPanel(false)} className="text-white">
                  ✕
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto p-4">
                {selectedProducts.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No products selected</p>
                ) : (
                  <>
                    {selectedProducts.map(item => (
                      <div key={item.id} className="flex items-center py-3 border-b border-gray-100">
                        <div className={`w-3 h-3 rounded-full mr-2 ${getCountryColor(item.country)} ${getCountryBorderColor(item.country)} border`}></div>
                        <img 
                          src={`https://difasho-backend-1.onrender.com/uploads/${item.img}`} 
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div className="ml-3 flex-1">
                          <p className="text-sm font-medium truncate">{item.name}</p>
                          <p className="text-xs text-gray-500">${item.price}</p>
                        </div>
                        <button 
                          onClick={() => setSelectedProducts(selectedProducts.filter(p => p.id !== item.id))}
                          className="text-red-500 hover:text-red-700"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </>
                )}
              </div>
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold">Total:</span>
                  <span className="text-lg font-bold text-green-600">${calculateTotal()}</span>
                </div>
                <button 
                  onClick={addSelectedToCart}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
                >
                  Add All to Cart
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header with search */}
        <div className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-30">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <motion.h1 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"
              >
                Global Marketplace
              </motion.h1>

              <div className="flex gap-4 items-center">
                <div className="relative">
                  <button 
                    onClick={() => setShowSelectionPanel(!showSelectionPanel)}
                    className="relative p-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {selectedProducts.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                        {selectedProducts.length}
                      </span>
                    )}
                  </button>
                </div>

                <div className="relative w-full md:w-64">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 shadow-sm transition-all duration-300 focus:shadow-md"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <svg 
                    className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar filters */}
            <div className="w-full lg:w-72 flex-shrink-0">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 border border-gray-100">
                <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                </h3>
                
                {/* Price Range Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-3 flex justify-between">
                    <span>Price Range</span>
                    <span className="text-green-600 font-semibold">${priceRange[0]} - ${priceRange[1]}</span>
                  </h4>
                  <div className="relative pt-1">
                    <div className="h-2 bg-gray-200 rounded-full">
                      <div 
                        className="absolute h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
                        style={{ left: `${(priceRange[0] / 200) * 100}%`, width: `${((priceRange[1] - priceRange[0]) / 200) * 100}%` }}
                      ></div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      step="1"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="absolute w-full h-2 opacity-0 top-0 cursor-pointer"
                    />
                    <input
                      type="range"
                      min="0"
                      max="200"
                      step="1"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="absolute w-full h-2 opacity-0 top-0 cursor-pointer"
                    />
                    <div className="flex justify-between mt-3">
                      <span className="text-xs text-gray-500">$0</span>
                      <span className="text-xs text-gray-500">$200</span>
                    </div>
                  </div>
                </div>
                
                {/* Category Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Categories</h4>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <motion.label 
                        key={category.id} 
                        className="flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category.id)}
                          onChange={() => toggleCategory(category.id)}
                          className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                        />
                        <span className="ml-3 text-sm text-gray-700 flex items-center">
                          <span className="mr-2">{category.icon}</span>
                          {category.name}
                        </span>
                      </motion.label>
                    ))}
                  </div>
                </div>
                
                {/* Country Filter */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Countries</h4>
                  <div className="space-y-2">
                    {countries.map(country => (
                      <motion.label 
                        key={country.id} 
                        className="flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedCountries.includes(country.id)}
                          onChange={() => toggleCountry(country.id)}
                          className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                        />
                        <span className="ml-3 text-sm text-gray-700 flex items-center">
                          <span className="mr-2">{country.flag}</span>
                          {country.name}
                        </span>
                      </motion.label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Products listing */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {filteredProducts.length} Products Found
                </h2>
                {filteredProducts.length > 0 && (
                  <button
                    onClick={toggleSelectAll}
                    className="flex items-center text-sm font-medium text-green-600 hover:text-green-700"
                  >
                    {selectAll ? (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Deselect All
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Select All
                      </>
                    )}
                  </button>
                )}
              </div>

              {Object.keys(productsByCategory).length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 bg-white rounded-2xl shadow-lg p-8"
                >
                  <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter criteria</p>
                  <button 
                    onClick={() => {
                      setSearchTerm('');
                      setPriceRange([0, 200]);
                      setSelectedCategories([]);
                      setSelectedCountries([]);
                    }}
                    className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                  >
                    Reset Filters
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-10">
                  {Object.entries(productsByCategory).map(([categoryId, categoryProducts]) => {
                    const category = categories.find(c => c.id === categoryId);
                    return (
                      <motion.div 
                        key={categoryId}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200 flex items-center">
                          <span className="mr-3">{category?.icon}</span>
                          {category ? category.name : categoryId}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {categoryProducts.map(product => {
                            const isUnavailable = product.status === "out of stock" || product.quantity <= 0;
                            const isSelected = selectedProducts.some(p => p.id === product._id);
                            const countryInfo = countries.find(c => c.id === product.country);
                            
                            return (
                              <motion.div 
                                key={product._id}
                                whileHover={{ y: -5 }}
                                className={`bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl border-2 ${
                                  isSelected ? 'border-green-500' : 'border-gray-100'
                                } relative`}
                              >
                                <div className="absolute top-3 left-3 z-10">
                                  <button
                                    onClick={() => toggleProductSelection(product)}
                                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                      isSelected 
                                        ? 'bg-green-500 text-white' 
                                        : 'bg-white/80 text-gray-500 hover:bg-green-100'
                                    } transition-colors shadow-sm`}
                                  >
                                    {isSelected ? (
                                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                      </svg>
                                    ) : (
                                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                      </svg>
                                    )}
                                  </button>
                                </div>

                                <div className="relative">
                                  <img
                                    src={`https://difasho-backend-1.onrender.com/uploads/${product.img}`}
                                    alt={product.name}
                                    className="w-full h-56 object-cover"
                                  />
                                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-green-600 text-sm font-semibold px-3 py-1.5 rounded-full shadow-sm">
                                    ${product.price}
                                  </div>
                                  <div className="absolute bottom-3 left-3 flex items-center">
                                    <span className="text-xs font-medium bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full">
                                      {getCountryFlag(product.country)} {getCountryName(product.country)}
                                    </span>
                                  </div>
                                </div>
                                <div className="p-5">
                                  <h3 className="text-lg font-semibold mb-2 text-gray-800">{product.name}</h3>
                                  
                                  {isUnavailable ? (
                                    <button
                                      disabled
                                      className="w-full bg-gray-200 text-gray-500 py-3 px-4 rounded-xl cursor-not-allowed flex items-center justify-center"
                                    >
                                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                      </svg>
                                      Unavailable
                                    </button>
                                  ) : (
                                    <div className="flex gap-2">
                                      <motion.button
                                        onClick={() => handleAddToCart(product)}
                                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                      >
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                        </svg>
                                        Add to Cart
                                      </motion.button>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductList;