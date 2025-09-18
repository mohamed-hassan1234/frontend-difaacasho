import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { 
  logoutUser, 
  clearError, 
  clearSuccess 
} from "../redux/reducer/userSlice";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Get user data from Redux store
  const { user, token, role, cart, loading } = useSelector(state => state.user);
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Handle logout
  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/"); // redirect to homepage
  };

  // Calculate cart totals from Redux state
  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + (item.quantity || 1) * parseFloat(item.price || 0),
    0
  );

  // Generate initials like Google: first letter of first name + first letter of last name
  const getUserInitials = (user) => {
    if (!user || !user.name) return "U";
    const nameParts = user.name.split(" ");
    if (nameParts.length === 1) return nameParts[0][0].toUpperCase();
    return `${nameParts[0][0].toUpperCase()}${nameParts[nameParts.length - 1][0].toUpperCase()}`;
  };

  // Get full name for tooltip
  const getFullName = (user) => {
    if (!user || !user.name) return "User";
    return user.name;
  };

  // Clear notifications when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearError());
      dispatch(clearSuccess());
    };
  }, [dispatch]);

  return (
    <header className={`fixed top-0 left-0 right-0 transition-all duration-500 z-50 ${
      scrolled 
        ? "bg-white/95 backdrop-blur-md shadow-xl py-2" 
        : "bg-gradient-to-r from-emerald-50 to-cyan-50 py-3"
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center group">
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <span className="text-white font-bold text-xl">FV</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-amber-200 rounded-full animate-ping absolute"></div>
              <div className="w-1.5 h-1.5 bg-amber-700 rounded-full z-10"></div>
            </div>
          </div>
          <div className="ml-3">
            <h1 className="font-bold text-xl bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
              FreshVeggies
            </h1>
            <p className="text-xs text-gray-500 -mt-1">Organic Market</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link 
            to="/" 
            className="font-medium text-gray-700 hover:text-emerald-600 transition-colors relative group"
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
          </Link>

          {/* Pages Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setHoveredMenu("pages")}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <button className="font-medium text-gray-700 hover:text-emerald-600 transition-colors flex items-center gap-1 group">
              Pages
              <i
                className={`fa-solid fa-chevron-down text-xs transition-transform duration-300 ${hoveredMenu === "pages" ? "rotate-180" : ""}`}
              ></i>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </button>
            <div
              className={`absolute top-full left-0 mt-4 bg-white rounded-xl shadow-2xl w-56 overflow-hidden transition-all duration-300 transform ${
                hoveredMenu === "pages" ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
              }`}
            >
              <div className="p-2">
                {!token && (
                  <>
                    <Link 
                      className="flex items-center px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors group"
                      to="/register"
                    >
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-3 group-hover:bg-emerald-200 transition-colors">
                        <i className="fa-solid fa-user-plus text-emerald-600"></i>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Register</p>
                        <p className="text-xs text-gray-500">Create new account</p>
                      </div>
                    </Link>
                    <Link 
                      className="flex items-center px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors group mt-1"
                      to="/login"
                    >
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors">
                        <i className="fa-solid fa-right-to-bracket text-blue-600"></i>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Login</p>
                        <p className="text-xs text-gray-500">Access your account</p>
                      </div>
                    </Link>
                  </>
                )}
                <Link 
                  className="flex items-center px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors group mt-1"
                  to="/veg"
                >
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3 group-hover:bg-green-200 transition-colors">
                    <i className="fa-solid fa-leaf text-green-600"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Products</p>
                    <p className="text-xs text-gray-500">Browse our items</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <Link 
            to="/contact" 
            className="font-medium text-gray-700 hover:text-emerald-600 transition-colors relative group"
          >
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setHoveredMenu("services")}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <button className="font-medium text-gray-700 hover:text-emerald-600 transition-colors flex items-center gap-1 group">
              Services
              <i
                className={`fa-solid fa-chevron-down text-xs transition-transform duration-300 ${hoveredMenu === "services" ? "rotate-180" : ""}`}
              ></i>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </button>
            <div
              className={`absolute top-full left-0 mt-4 bg-white rounded-xl shadow-2xl w-56 overflow-hidden transition-all duration-300 transform ${
                hoveredMenu === "services" ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
              }`}
            >
              <div className="p-2">
                <Link 
                  className="flex items-center px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors group"
                  to="/ourservice"
                >
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3 group-hover:bg-purple-200 transition-colors">
                    <i className="fa-solid fa-concierge-bell text-purple-600"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Our Service</p>
                    <p className="text-xs text-gray-500">What we offer</p>
                  </div>
                </Link>
                <Link 
                  className="flex items-center px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors group mt-1"
                  to="/blog"
                >
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-3 group-hover:bg-amber-200 transition-colors">
                    <i className="fa-solid fa-blog text-amber-600"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Blogs</p>
                    <p className="text-xs text-gray-500">Latest articles</p>
                  </div>
                </Link>
                <Link 
                  className="flex items-center px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors group mt-1"
                  to="/aboutus"
                >
                  <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center mr-3 group-hover:bg-cyan-200 transition-colors">
                    <i className="fa-solid fa-users text-cyan-600"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">About Us</p>
                    <p className="text-xs text-gray-500">Our story</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Desktop Auth & Cart Section */}
        <div className="hidden lg:flex items-center gap-4">
          {token ? (
            <>
              {role !== "admin" && (
                <Link
                  to="/cart"
                  className="relative flex items-center p-2 rounded-xl hover:bg-emerald-50 transition-colors group"
                >
                  <div className="relative">
                    <i className="fa-solid fa-cart-shopping text-2xl text-emerald-600 group-hover:scale-110 transition-transform"></i>
                    {cartCount > 0 && (
                      <div className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shadow-md">
                        {cartCount}
                      </div>
                    )}
                  </div>
                  {cartTotal > 0 && (
                    <span className="ml-2 text-sm font-semibold text-gray-700 min-w-[60px]">
                      ${cartTotal.toFixed(2)}
                    </span>
                  )}
                </Link>
              )}

              {/* Profile with dropdown */}
              <div className="relative"
                onMouseEnter={() => setHoveredMenu("profile")}
                onMouseLeave={() => setHoveredMenu(null)}
              >
                <button className="flex items-center gap-2 p-1 rounded-full hover:bg-emerald-50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white flex items-center justify-center font-bold shadow-md">
                    {getUserInitials(user)}
                  </div>
                </button>
                
                {/* Profile dropdown */}
                <div
                  className={`absolute top-full right-0 mt-4 bg-white rounded-xl shadow-2xl w-64 overflow-hidden transition-all duration-300 transform ${
                    hoveredMenu === "profile" ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white flex items-center justify-center font-bold text-lg shadow-md">
                        {getUserInitials(user)}
                      </div>
                      <div className="ml-3">
                        <p className="font-semibold text-gray-800">{getFullName(user)}</p>
                        <p className="text-xs text-gray-500">Welcome back!</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-2">
                    <Link 
                      to="/profile" 
                      className="flex items-center px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors group"
                    >
                      <i className="fa-solid fa-user text-emerald-600 w-5"></i>
                      <span className="ml-3 font-medium text-gray-700">My Profile</span>
                    </Link>
                    
                    {role !== "admin" && (
                      <Link 
                        to="/orders" 
                        className="flex items-center px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors group mt-1"
                      >
                        <i className="fa-solid fa-box text-blue-600 w-5"></i>
                        <span className="ml-3 font-medium text-gray-700">My Orders</span>
                      </Link>
                    )}
                    
                    <button
                      onClick={handleLogout}
                      className="flex items-center px-4 py-3 rounded-lg hover:bg-red-50 transition-colors group mt-1 w-full text-left"
                      disabled={loading}
                    >
                      <i className="fa-solid fa-right-from-bracket text-red-600 w-5"></i>
                      <span className="ml-3 font-medium text-gray-700">
                        {loading ? "Logging out..." : "Logout"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl border border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-colors font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-md hover:shadow-lg font-medium"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-6 h-0.5 bg-emerald-600 rounded-full transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-emerald-600 rounded-full transition-opacity ${menuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`w-6 h-0.5 bg-emerald-600 rounded-full transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden absolute top-full inset-x-0 bg-white shadow-2xl rounded-b-2xl overflow-hidden transition-all duration-500 ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-6">
            <Link 
              to="/" 
              className="font-medium text-gray-700 py-2 border-b border-gray-100"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            
            {/* Mobile Pages Accordion */}
            <div className="border-b border-gray-100 pb-2">
              <button 
                className="flex items-center justify-between w-full font-medium text-gray-700 py-2"
                onClick={() => setHoveredMenu(hoveredMenu === "mobile-pages" ? null : "mobile-pages")}
              >
                <span>Pages</span>
                <i className={`fa-solid fa-chevron-down transition-transform ${hoveredMenu === "mobile-pages" ? "rotate-180" : ""}`}></i>
              </button>
              <div className={`overflow-hidden transition-all duration-500 ${hoveredMenu === "mobile-pages" ? "max-h-96" : "max-h-0"}`}>
                <div className="pl-4 py-2 flex flex-col gap-4">
                  {!token && (
                    <>
                      <Link 
                        to="/register" 
                        className="flex items-center text-gray-600"
                        onClick={() => setMenuOpen(false)}
                      >
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                          <i className="fa-solid fa-user-plus text-emerald-600"></i>
                        </div>
                        Register
                      </Link>
                      <Link 
                        to="/login" 
                        className="flex items-center text-gray-600"
                        onClick={() => setMenuOpen(false)}
                      >
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                          <i className="fa-solid fa-right-to-bracket text-blue-600"></i>
                        </div>
                        Login
                      </Link>
                    </>
                  )}
                  <Link 
                    to="/veg" 
                    className="flex items-center text-gray-600"
                    onClick={() => setMenuOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3">
                      <i className="fa-solid fa-leaf text-green-600"></i>
                    </div>
                    Products
                  </Link>
                </div>
              </div>
            </div>
            
            <Link 
              to="/contact" 
              className="font-medium text-gray-700 py-2 border-b border-gray-100"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
            
            {/* Mobile Services Accordion */}
            <div className="border-b border-gray-100 pb-2">
              <button 
                className="flex items-center justify-between w-full font-medium text-gray-700 py-2"
                onClick={() => setHoveredMenu(hoveredMenu === "mobile-services" ? null : "mobile-services")}
              >
                <span>Services</span>
                <i className={`fa-solid fa-chevron-down transition-transform ${hoveredMenu === "mobile-services" ? "rotate-180" : ""}`}></i>
              </button>
              <div className={`overflow-hidden transition-all duration-500 ${hoveredMenu === "mobile-services" ? "max-h-96" : "max-h-0"}`}>
                <div className="pl-4 py-2 flex flex-col gap-4">
                  <Link 
                    to="/ourservice" 
                    className="flex items-center text-gray-600"
                    onClick={() => setMenuOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                      <i className="fa-solid fa-concierge-bell text-purple-600"></i>
                    </div>
                    Our Service
                  </Link>
                  <Link 
                    to="/blog" 
                    className="flex items-center text-gray-600"
                    onClick={() => setMenuOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                      <i className="fa-solid fa-blog text-amber-600"></i>
                    </div>
                    Blogs
                  </Link>
                  <Link 
                    to="/aboutus" 
                    className="flex items-center text-gray-600"
                    onClick={() => setMenuOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center mr-3">
                      <i className="fa-solid fa-users text-cyan-600"></i>
                    </div>
                    About Us
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Mobile Auth Section */}
            {token ? (
              <div className="pt-4 border-t border-gray-100">
                {role !== "admin" && (
                  <Link 
                    to="/cart" 
                    className="flex items-center justify-between py-3 px-4 bg-emerald-50 rounded-xl mb-4"
                    onClick={() => setMenuOpen(false)}
                  >
                    <div className="flex items-center">
                      <i className="fa-solid fa-cart-shopping text-emerald-600 text-xl mr-3"></i>
                      <span className="font-medium">Shopping Cart</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                        {cartCount}
                      </span>
                      <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                    </div>
                  </Link>
                )}
                
                <Link 
                  to="/profile" 
                  className="flex items-center py-3 px-4 bg-gray-50 rounded-xl mb-3"
                  onClick={() => setMenuOpen(false)}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white flex items-center justify-center font-bold mr-3">
                    {getUserInitials(user)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{getFullName(user)}</p>
                    <p className="text-xs text-gray-500">View your profile</p>
                  </div>
                </Link>
                
                <button
                  onClick={() => { handleLogout(); setMenuOpen(false); }}
                  className="w-full py-3 px-4 border border-red-500 text-red-600 rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center"
                  disabled={loading}
                >
                  <i className="fa-solid fa-right-from-bracket mr-2"></i>
                  {loading ? "Logging out..." : "Logout"}
                </button>
              </div>
            ) : (
              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <Link
                  to="/login"
                  className="flex-1 py-3 text-center border border-emerald-500 text-emerald-600 rounded-xl hover:bg-emerald-500 hover:text-white transition-colors font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex-1 py-3 text-center bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;