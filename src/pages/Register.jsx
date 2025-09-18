// Register.js (corrected navigation logic)
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../redux/reducer/userSlice";
import { registerAdmin } from "../redux/reducer/adminSlice";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  const { loading: userLoading, error: userError, success: userSuccess } = useSelector(state => state.user);
  const { loading: adminLoading, error: adminError, success: adminSuccess } = useSelector(state => state.admin);

  const [activeTab, setActiveTab] = useState("user");
  const [formData, setFormData] = useState({ 
    name: "",
    email: "", 
    password: "",
    phone: "",
    secretKey: ""
  });
  const [formErrors, setFormErrors] = useState({});
  const [isHovered, setIsHovered] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);

  // Floating background animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let particlesArray = [];
    const numberOfParticles = 100;
    
    // Measure title element to avoid overlapping
    const title = document.querySelector('h2');
    let titleBounds = null;
    if (title) {
      titleBounds = title.getBoundingClientRect();
    }
    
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
        
        if (this.x > canvas.width || this.x < 0) {
          this.speedX = -this.speedX;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.speedY = -this.speedY;
        }
        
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
    
    function init() {
      particlesArray = [];
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }
    
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      
      connectParticles();
      requestAnimationFrame(animate);
    }
    
    function connectParticles() {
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
    }
    
    init();
    animate();
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Validate form fields
  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    else if (formData.name.length < 3) errors.name = "Name must be at least 3 characters";
    
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) errors.email = "Email is invalid";
    
    if (!formData.password) errors.password = "Password is required";
    else if (formData.password.length < 6) errors.password = "Password must be at least 6 characters";
    
    if (!formData.phone) errors.phone = "Phone is required";

    if (activeTab === "admin" && !formData.secretKey.trim()) {
      errors.secretKey = "Secret key is required for admin registration";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: "" });
    }
  };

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

    if (activeTab === "user") {
      dispatch(registerUser(formData));
    } else {
      dispatch(registerAdmin({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        secretKey: formData.secretKey
      }));
    }
  };

  // Show success alerts and redirect to login
  useEffect(() => {
    if (userSuccess) {
      Swal.fire({
        title: 'Account Created!',
        text: 'User account registered successfully. Please login.',
        icon: 'success',
        confirmButtonText: 'Go to Login',
        confirmButtonColor: '#3b82f6',
        background: '#1f2937',
        color: 'white',
        iconColor: '#3b82f6',
      }).then(() => navigate("/login"));
    }
  }, [userSuccess, navigate]);

  useEffect(() => {
    if (adminSuccess) {
      Swal.fire({
        title: 'Admin Account Created!',
        text: 'Admin account registered successfully. Please login.',
        icon: 'success',
        confirmButtonText: 'Go to Login',
        confirmButtonColor: '#3b82f6',
        background: '#1f2937',
        color: 'white',
        iconColor: '#3b82f6',
      }).then(() => navigate("/login"));
    }
  }, [adminSuccess, navigate]);

  // Show error alerts
  useEffect(() => {
    if (userError) {
      Swal.fire({
        title: 'Registration Failed',
        text: userError,
        icon: 'error',
        confirmButtonText: 'Try Again',
        confirmButtonColor: '#3b82f6',
        background: '#1f2937',
        color: 'white',
        iconColor: '#e63946',
      });
    }
  }, [userError]);

  useEffect(() => {
    if (adminError) {
      Swal.fire({
        title: 'Admin Registration Failed',
        text: adminError,
        icon: 'error',
        confirmButtonText: 'Try Again',
        confirmButtonColor: '#3b82f6',
        background: '#1f2937',
        color: 'white',
        iconColor: '#e63946',
      });
    }
  }, [adminError]);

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

      <style jsx>{`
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

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex justify-center mb-4"
        >
          <div className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 p-3 shadow-lg">
            <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
        </motion.div>
        
        <motion.h2 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
          className="mt-6 text-center text-3xl font-extrabold text-white"
        >
          Create your account
        </motion.h2>
      </div>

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

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-2 text-center text-sm text-gray-300 mb-6"
          >
            Or{' '}
            <Link 
              to="/login" 
              className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
            >
              sign in to your existing account
            </Link>
          </motion.p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">Name</label>
              <div className="mt-1 relative">
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-3 border border-gray-600 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 bg-gray-700 text-white input-glow"
                  placeholder="Enter your full name"
                />
                {formErrors.name && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-400 flex items-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {formErrors.name}
                  </motion.p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-3 border border-gray-600 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 bg-gray-700 text-white input-glow"
                  placeholder="Enter your email"
                />
                {formErrors.email && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-400 flex items-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {formErrors.email}
                  </motion.p>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">Password</label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-3 border border-gray-600 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 bg-gray-700 text-white input-glow"
                  placeholder="Enter your password"
                />
                {formErrors.password && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-400 flex items-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {formErrors.password}
                  </motion.p>
                )}
              </div>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300">Phone</label>
              <div className="mt-1 relative">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-3 border border-gray-600 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 bg-gray-700 text-white input-glow"
                  placeholder="Enter your phone number"
                />
                {formErrors.phone && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-400 flex items-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {formErrors.phone}
                  </motion.p>
                )}
              </div>
            </div>

            {/* Admin Secret Key */}
            <AnimatePresence>
              {activeTab === "admin" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <label htmlFor="secretKey" className="block text-sm font-medium text-gray-300">Admin Secret Key</label>
                  <div className="mt-1 relative">
                    <input
                      id="secretKey"
                      name="secretKey"
                      type="password"
                      placeholder="Enter your admin secret key"
                      value={formData.secretKey}
                      onChange={handleChange}
                      className="appearance-none block w-full px-3 py-3 border border-gray-600 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 bg-gray-700 text-white input-glow"
                    />
                    {formErrors.secretKey && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 text-sm text-red-400 flex items-center"
                      >
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        {formErrors.secretKey}
                      </motion.p>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-gray-400">
                    You must have the admin secret key to register as an administrator.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-200 relative overflow-hidden"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {activeTab === "user" ? 'Creating account...' : 'Creating admin account...'}
                  </div>
                ) : (
                  activeTab === "user" ? 'Create User Account' : 'Create Admin Account'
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

          <div className="mt-6 pt-4 border-t border-gray-700">
            <p className="text-center text-sm text-gray-400">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Your Company Name. All rights reserved.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;