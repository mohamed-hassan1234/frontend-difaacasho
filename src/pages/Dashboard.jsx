import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Leaf,
  Coffee,
  Apple,
  Activity,
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
  LogOut,
  Settings,
  HelpCircle,
  Sun,
  Moon,
  Users
} from "lucide-react";
import Greenvegtable from "../components/Greenvegtable";
import Freshtea from "../components/Freshtea";
import FreshFruitCRUD from "../components/FrshFruit";
import FreshDread from "../components/FreshDread";
import FreshBread from "../components/FreshBread";
import Orders from "./Customers";
import { Link } from "react-router-dom";
import Setting from "./Setting";
import Dash from "../components/Dash";

const Dashboard = () => {
  const [activeView, setActiveView] = useState("dash");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage or system preference
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem("darkMode");
      if (saved !== null) {
        return JSON.parse(saved);
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update screen size state
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Apply dark mode class to body and save preference
  useEffect(() => {
    const htmlElement = document.documentElement;
    
    if (darkMode) {
      htmlElement.classList.add('dark');
      htmlElement.setAttribute('data-theme', 'dark');
    } else {
      htmlElement.classList.remove('dark');
      htmlElement.setAttribute('data-theme', 'light');
    }
    
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const sections = [
    { name: "dash", label: "Dashboard", icon: <Home className="w-5 h-5" /> },
    { name: "vegetables", label: "Green Vegetables", icon: <Leaf className="w-5 h-5" /> },
    { name: "tea", label: "Fresh Tea", icon: <Coffee className="w-5 h-5" /> },
    { name: "fruit", label: "Fresh Fruit", icon: <Apple className="w-5 h-5" /> },
    { name: "fruitdread", label: "Fruit Dread", icon: <Activity className="w-5 h-5" /> },
    { name: "bread", label: "Fresh Bread", icon: <ShoppingBag className="w-5 h-5" /> },
    { name: "customers", label: "Customers", icon: <Users className="w-5 h-5" /> },
    { name: "setting", label: "Settings", icon: <Settings className="w-5 h-5" /> },
  ];

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString(undefined, { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };

  const renderContent = () => {
    switch (activeView) {
      case "vegetables":
        return <Greenvegtable />;
      case "tea":
        return <Freshtea />;
      case "fruit":
        return <FreshFruitCRUD />;
      case "fruitdread":
        return <FreshDread />;
      case "bread":
        return <FreshBread />;
      case "customers":
        return <Orders />;
      case "setting":
        return <Setting />;
      case "dash":
      default:
        return <Dash />;
    }
  };

  return (
    <div className={`flex min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Overlay for mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Fixed position */}
      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen || !isMobile ? 0 : -300
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={`fixed z-50 w-64 shadow-xl h-full overflow-y-auto flex flex-col border-r transition-colors duration-300 ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}
      >
        <div className={`p-4 md:p-6 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`text-xl md:text-2xl font-bold flex items-center ${
                darkMode ? 'text-green-400' : 'text-green-600'
              }`}
            >
              <Leaf className="mr-2 w-5 h-5" /> Fresh Foods
            </motion.h1>
            <button
              className="md:hidden p-1 md:p-2 rounded-md transition-colors"
              onClick={() => setSidebarOpen(false)}
            >
              <X className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
            </button>
          </div>

          {/* <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`flex items-center p-3 rounded-lg mb-6 ${
              darkMode ? 'bg-green-900/20' : 'bg-green-50'
            }`}
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold">
              A
            </div>
            <div className="ml-3">
              <p className={`text-sm font-medium ${darkMode ? 'text-white' : ''}`}>Admin User</p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Administrator</p>
            </div>
          </motion.div> */}
        </div>

        <div className="flex-1 p-3 md:p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-3">Main Menu</p>
          <ul className="space-y-1">
            {sections.map((section, index) => (
              <motion.li 
                key={section.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <button
                  onClick={() => {
                    setActiveView(section.name);
                    if (isMobile) setSidebarOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full text-left p-3 rounded-lg transition-all duration-300 font-medium ${
                    activeView === section.name
                      ? `${darkMode ? 'bg-green-900/20 text-green-400 border-green-400' : 'bg-green-50 text-green-600 border-green-600'} border-l-4`
                      : `hover:${darkMode ? 'bg-gray-700' : 'bg-gray-50'} ${darkMode ? 'text-gray-300' : 'text-gray-600'}`
                  }`}
                >
                  <span className={activeView === section.name ? 
                    (darkMode ? 'text-green-400' : 'text-green-600') : 
                    (darkMode ? 'text-gray-500' : 'text-gray-400')
                  }>
                    {section.icon}
                  </span>
                  <span className="text-sm md:text-base">{section.label}</span>
                  {activeView === section.name && (
                    <motion.div 
                      layoutId="activeTab"
                      className={`ml-auto w-2 h-2 rounded-full ${darkMode ? 'bg-green-400' : 'bg-green-600'}`}
                      initial={false}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                    />
                  )}
                </button>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className={`p-3 md:p-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <ul className="space-y-1">
            <motion.li
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              
            </motion.li>
            <motion.li
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
            
            </motion.li>
            <motion.li
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              
            </motion.li>
          </ul>
        </div>
      </motion.aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden ml-0 md:ml-64 transition-all duration-300">
        {/* Header */}
        <header className={`shadow-sm z-10 py-3 md:py-4 px-4 md:px-6 flex items-center justify-between transition-colors duration-300 ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        }`}>
          <div className="flex items-center">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-md transition-colors ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              } mr-3 md:mr-4`}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
            </motion.button>
            <motion.h1 
              key={activeView}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}
            >
              {sections.find(s => s.name === activeView)?.label || "Dashboard"}
            </motion.h1>
          </div>
          
          <div className="flex items-center space-x-3 md:space-x-4">
            {/* Dark/Light Mode Toggle */}
            <motion.button 
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full transition-colors ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
            >
              <AnimatePresence mode="wait">
                {darkMode ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-5 h-5 text-yellow-400" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-5 h-5 text-gray-600" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </header>

        {/* Content area */}
        <div className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;