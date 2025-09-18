import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Foter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribed with:', email);
    setEmail('');
  };

  return (
    <>
      <div className='relative bg-gradient-to-b from-green-900 to-emerald-900 overflow-hidden'>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i}
              className="absolute rounded-full animate-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 20 + 5}px`,
                height: `${Math.random() * 20 + 5}px`,
                backgroundColor: `rgba(255, 255, 255, ${Math.random() * 0.2})`,
                animationDelay: `${i * 0.7}s`,
                animationDuration: `${Math.random() * 10 + 15}s`
              }}
            />
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="relative py-16 px-6 bg-gradient-to-r from-emerald-800/40 to-green-800/40 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">Stay Updated with Organic News</h2>
              <p className="text-emerald-100">Get the latest updates on organic foods, recipes, and sustainable living</p>
            </div>
            
            {/* <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-6 py-3 rounded-full bg-white/90 focus:bg-white focus:ring-4 ring-emerald-300 outline-none transition-all duration-300 w-full sm:w-72"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button 
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Subscribe
              </button>
            </form> */}
          </div>
        </div>

        {/* Footer Section */}
        <div className={`relative backdrop-blur-md flex flex-col lg:flex-row justify-evenly items-start p-6 sm:p-12 gap-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Contact Info */}
          <div className="text-white space-y-4 transform hover:-translate-y-2 transition-transform duration-500">
            <h1 className="text-2xl font-bold mb-3 text-emerald-300 border-b-2 border-emerald-400 pb-2">Contact Info</h1>
            <div className="flex items-start gap-3 group">
              <div className="mt-1 text-emerald-300 group-hover:scale-125 transition-transform duration-300">
                <i className="fas fa-phone"></i>
              </div>
              <div>
                <p className="text-emerald-300 font-medium">Phone:</p>
                <p className="font-light group-hover:text-emerald-200 transition-colors duration-300">+252 61  2560774</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 group">
              <div className="mt-1 text-emerald-300 group-hover:scale-125 transition-transform duration-300">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <p className="text-emerald-300 font-medium">Address:</p>
                <p className="font-light group-hover:text-emerald-200 transition-colors duration-300">KM4 Hodan District,<br />Mogadishu-Somalia</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 group">
              <div className="mt-1 text-emerald-300 group-hover:scale-125 transition-transform duration-300">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <p className="text-emerald-300 font-medium">Email:</p>
                <p className="font-light group-hover:text-emerald-200 transition-colors duration-300">moha@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Social & Newsletter */}
          {/* <div className="text-center transform hover:-translate-y-2 transition-transform duration-500">
            <h2 className="text-2xl font-bold text-emerald-300 mb-4 border-b-2 border-emerald-400 pb-2">Follow Us</h2>
            <p className="text-white mb-6 max-w-xs">Join our community for organic food tips, recipes, and sustainable living inspiration</p>
            
            <div className="flex gap-5 justify-center mb-8">
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-emerald-600 hover:scale-110 transition-all duration-300 group">
                <i className="fa-brands fa-google text-white text-xl group-hover:text-white"></i>
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-blue-600 hover:scale-110 transition-all duration-300 group">
                <i className="fa-brands fa-facebook text-white text-xl group-hover:text-white"></i>
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-blue-500 hover:scale-110 transition-all duration-300 group">
                <i className="fa-brands fa-linkedin text-white text-xl group-hover:text-white"></i>
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-red-600 hover:scale-110 transition-all duration-300 group">
                <i className="fa-brands fa-youtube text-white text-xl group-hover:text-white"></i>
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-pink-600 hover:scale-110 transition-all duration-300 group">
                <i className="fa-brands fa-instagram text-white text-xl group-hover:text-white"></i>
              </a>
            </div>
            
            <div className="bg-emerald-800/40 p-4 rounded-xl backdrop-blur-sm">
              <p className="text-white mb-2">Download Our Mobile App</p>
              <div className="flex gap-3 justify-center">
                <button className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-300">
                  <i className="fab fa-apple"></i>
                  <span>App Store</span>
                </button>
                <button className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-300">
                  <i className="fab fa-google-play"></i>
                  <span>Play Store</span>
                </button>
              </div>
            </div>
          </div> */}

          {/* Quick Links */}
          <div className="text-white space-y-4 transform hover:-translate-y-2 transition-transform duration-500">
            <h1 className="text-2xl font-bold mb-3 text-emerald-300 border-b-2 border-emerald-400 pb-2">Quick Links</h1>
            <div className="grid grid-cols-1 gap-3">
              <Link 
                to="/" 
                className="group flex items-center gap-2 hover:text-emerald-300 transition-all duration-300"
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                <span>Home</span>
              </Link>
              <Link 
                to="/Contact" 
                className="group flex items-center gap-2 hover:text-emerald-300 transition-all duration-300"
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                <span>Contact</span>
              </Link>
              <Link 
                to="/Ourservice" 
                className="group flex items-center gap-2 hover:text-emerald-300 transition-all duration-300"
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                <span>Our Services</span>
              </Link>
              <Link 
                to="/AboutUs" 
                className="group flex items-center gap-2 hover:text-emerald-300 transition-all duration-300"
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                <span>About Us</span>
              </Link>
              <Link 
                to="/veg" 
                className="group flex items-center gap-2 hover:text-emerald-300 transition-all duration-300"
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                <span>Organic Products</span>
              </Link>
              {/* <Link 
                to="/Recipes" 
                className="group flex items-center gap-2 hover:text-emerald-300 transition-all duration-300"
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                <span>Healthy Recipes</span>
              </Link> */}
            </div>
            
            {/* <div className="mt-6 pt-4 border-t border-emerald-700">
              <h3 className="text-emerald-300 font-medium mb-2">Organic Certification</h3>
              <div className="flex gap-3">
                <div className="bg-white/10 p-2 rounded-lg hover:scale-105 transition-transform duration-300">
                  <div className="h-10 w-10 bg-emerald-400 rounded-lg flex items-center justify-center">
                    <i className="fas fa-leaf text-white"></i>
                  </div>
                </div>
                <div className="bg-white/10 p-2 rounded-lg hover:scale-105 transition-transform duration-300">
                  <div className="h-10 w-10 bg-emerald-400 rounded-lg flex items-center justify-center">
                    <i className="fas fa-seedling text-white"></i>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
        
        {/* Copyright Section */}
        {/* <div className="relative border-t border-emerald-800 py-6 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-emerald-200 text-sm">
              © {new Date().getFullYear()} Ramaas Organic Foods. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-emerald-200 hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-emerald-200 hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-emerald-200 hover:text-white transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
        </div> */}
      </div>
      
      {/* Add keyframes for floating animation */}
      <style>
        {`
          @keyframes float {
            0% {
              transform: translateY(0) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(10deg);
            }
            100% {
              transform: translateY(0) rotate(0deg);
            }
          }
          .animate-float {
            animation: float 5s ease-in-out infinite;
          }
        `}
      </style>
    </>
  );
};

export default Foter;