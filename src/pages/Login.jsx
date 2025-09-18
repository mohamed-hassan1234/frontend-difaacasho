// Login.jsx (corrected navigation logic)
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/reducer/userSlice";
import { loginAdmin } from "../redux/reducer/adminSlice";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  // State selectors
  const { 
    loading: userLoading, 
    error: userError, 
    isAuthenticated: userAuthenticated
  } = useSelector(state => state.user);
  
  const { 
    loading: adminLoading, 
    error: adminError, 
    isAuthenticated: adminAuthenticated
  } = useSelector(state => state.admin);

  // Local state
  const [activeTab, setActiveTab] = useState("user");
  const [formData, setFormData] = useState({ 
    email: "", 
    password: "",
    secretKey: ""
  });
  const [errors, setErrors] = useState({});
  const [isHovered, setIsHovered] = useState(false);

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let particlesArray = [];
    const numberOfParticles = 100;
    
    // Get title bounds to avoid overlapping
    const title = document.querySelector('h2');
    let titleBounds = title ? title.getBoundingClientRect() : null;
    
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 5 + 1;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${Math.random() * 90 + 190}, 70%, 60%)`;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Boundary collision
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        
        // Avoid title area
        if (titleBounds && 
            this.x > titleBounds.left && 
            this.x < titleBounds.right && 
            this.y > titleBounds.top && 
            this.y < titleBounds.bottom) {
          this.speedX = -this.speedX;
          this.speedY = -this.speedY;
        }
      }
      
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    // Initialize particles
    const init = () => {
      particlesArray = [];
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };
    
    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      
      connectParticles();
      requestAnimationFrame(animate);
    };
    
    // Connect particles with lines
    const connectParticles = () => {
      const opacityValue = 0.2;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            ctx.strokeStyle = `rgba(128, 90, 213, ${opacityValue * (1 - distance/150)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    };
    
    // Start animation
    init();
    animate();
    
    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    
    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email address is invalid";
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    // Secret key validation for admin
    if (activeTab === "admin" && !formData.secretKey) {
      newErrors.secretKey = "Secret key is required for admin access";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Shake animation for form when validation fails
      const form = e.target;
      form.classList.add('shake');
      setTimeout(() => form.classList.remove('shake'), 500);
      
      // Show error alert
      Swal.fire({
        title: "Validation Error",
        text: "Please fix the errors in the form",
        icon: "error",
        confirmButtonColor: "#e63946",
        background: '#1f2937',
        color: 'white',
        iconColor: '#e63946',
        confirmButtonText: 'Try Again'
      });
      return;
    }
    
    // Dispatch appropriate login action
    if (activeTab === "user") {
      dispatch(loginUser({
        email: formData.email,
        password: formData.password
      }));
    } else {
      dispatch(loginAdmin({
        email: formData.email,
        password: formData.password,
        secretKey: formData.secretKey
      }));
    }
  };

  // Handle successful authentication
  useEffect(() => {
    // Check if user is authenticated
    if (userAuthenticated) {
      Swal.fire({
        title: "Login Successful!",
        text: "Welcome back!",
        icon: "success",
        confirmButtonColor: "#4361ee",
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false,
        position: "top-end",
        background: '#1f2937',
        color: 'white',
        iconColor: '#4361ee',
        toast: true
      }).then(() => {
        navigate("/", { replace: true });
      });
    }
    
    // Check if admin is authenticated
    if (adminAuthenticated) {
      Swal.fire({
        title: "Admin Login Successful!",
        text: "Welcome to the admin dashboard.",
        icon: "success",
        confirmButtonColor: "#4361ee",
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false,
        position: "top-end",
        background: '#1f2937',
        color: 'white',
        iconColor: '#4361ee',
        toast: true
      }).then(() => {
        navigate("/dashboard", { replace: true });
      });
    }
  }, [userAuthenticated, adminAuthenticated, navigate]);

  // Show error alerts for user login
  useEffect(() => {
    if (userError) {
      Swal.fire({
        title: "Login Failed",
        text: userError,
        icon: "error",
        confirmButtonColor: "#e63946",
        background: '#1f2937',
        color: 'white',
        iconColor: '#e63946'
      });
    }
  }, [userError]);

  // Show error alerts for admin login
  useEffect(() => {
    if (adminError) {
      Swal.fire({
        title: "Admin Login Failed",
        text: adminError,
        icon: "error",
        confirmButtonColor: "#e63946",
        background: '#1f2937',
        color: 'white',
        iconColor: '#e63946'
      });
    }
  }, [adminError]);

  // Check if already authenticated on component mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    
    if (token && role === "admin") {
      navigate("/dashboard", { replace: true });
    } else if (token && role === "user") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const isLoading = userLoading || adminLoading;

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background canvas */}
      <canvas 
        ref={canvasRef} 
        className="fixed top-0 left-0 w-full h-full -z-10"
        style={{ background: 'linear-gradient(125deg, #0f172a 0%, #1e293b 50%, #334155 100%)' }}
      />
      
      {/* Floating particles overlay */}
      <div className="fixed inset-0 -z-10 opacity-30">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              filter: 'blur(40px)',
              animation: `float ${Math.random() * 15 + 10}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(5vw, 10vh) rotate(5deg); }
          50% { transform: translate(10vw, 5vh) rotate(0deg); }
          75% { transform: translate(5vw, -5vh) rotate(-5deg); }
        }
        
        .shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
        
        @keyframes shake {
          10%, 90% { transform: translateX(-1px); }
          20%, 80% { transform: translateX(2px); }
          30%, 50%, 70% { transform: translateX(-4px); }
          40%, 60% { transform: translateX(4px); }
        }
        
        .gradient-border {
          border: double 2px transparent;
          background-image: linear-gradient(#1f2937, #1f2937), 
                            linear-gradient(45deg, #6366f1, #8b5cf6, #ec4899);
          background-origin: border-box;
          background-clip: padding-box, border-box;
        }
        
        .input-glow:focus {
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
        }
      `}</style>

      {/* Logo and title section */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex justify-center mb-4"
        >
          <div className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 p-3 shadow-lg">
            <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
        </motion.div>
        
        <motion.h2 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
          className="mt-6 text-center text-3xl font-extrabold text-white"
        >
          Sign in to your account
        </motion.h2>
        
        <motion.p 
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="mt-2 text-center text-sm text-gray-300"
        >
          Or{' '}
          <Link 
            to="/register" 
            className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
          >
            create a new account
          </Link>
        </motion.p>
      </div>

      {/* Login form */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10"
      >
        <div className="bg-gray-800 bg-opacity-70 backdrop-blur-md py-8 px-4 shadow-2xl sm:rounded-2xl sm:px-10 gradient-border">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-6">
            <div className="border-b border-gray-600 w-full">
              <nav className="-mb-px flex space-x-8 justify-center">
                <button
                  onClick={() => setActiveTab("user")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "user"
                      ? "border-indigo-500 text-indigo-400"
                      : "border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-400"
                  } transition-colors duration-200`}
                >
                  User Account
                </button>
                <button
                  onClick={() => setActiveTab("admin")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "admin"
                      ? "border-indigo-500 text-indigo-400"
                      : "border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-400"
                  } transition-colors duration-200`}
                >
                  Admin Account
                </button>
              </nav>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email address
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-3 border border-gray-600 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 bg-gray-700 text-white input-glow"
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-400 flex items-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {errors.email}
                  </motion.p>
                )}
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-3 border border-gray-600 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 bg-gray-700 text-white input-glow"
                  placeholder="Enter your password"
                />
                {errors.password && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-400 flex items-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 极 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {errors.password}
                  </motion.p>
                )}
              </div>
            </div>

            {/* Admin Secret Key (Conditional) */}
            <AnimatePresence>
              {activeTab === "admin" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <label htmlFor="secretKey" className="block text-sm font-medium text-gray-300">
                    Admin Secret Key
                  </label>
                  <div className="mt-1 relative">
                    <input
                      id="secretKey"
                      name="secretKey"
                      type="password"
                      required={activeTab === "admin"}
                      value={formData.secretKey}
                      onChange={handleChange}
                      className="appearance-none block w-full px-3 py-3 border border-gray-600 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 bg-gray-700 text-white input-glow"
                      placeholder="Enter admin secret key"
                    />
                    {errors.secretKey && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 text-sm text-red-400 flex items-center"
                      >
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 极 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2极v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        {errors.secretKey}
                      </motion.p>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-gray-400">
                    Required for administrator access
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Remember me and Forgot password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-600 rounded bg-gray-700"
                />
                <label htmlFor="remember-me" className="ml-2 block text极-sm text-gray-300">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200">
                  Forgot your password?
                </a>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus极:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-200 relative overflow-hidden"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 极 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </div>
                ) : (
                  `Sign in as ${activeTab === "user" ? "User" : "Admin"}`
                )}
                
                {/* Button shine effect */}
                {isHovered && !isLoading && (
                  <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 400, opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0 bg-white bg-opacity-20 skew-x-12"
                  />
                )}
              </motion.button>
            </div>
          </form>

          {/* Registration link */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="极w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-800 bg-opacity-70 text-gray-400">
                  New to our platform?
                </span>
              </div>
            </div>

            <div className="mt-4 text-center">
              <Link
                to="/register"
                className="inline-block w-full py-2 px-4 border border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-300 bg-gray-极700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
              >
                Create a new account
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Your Company Name. All rights reserved.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;