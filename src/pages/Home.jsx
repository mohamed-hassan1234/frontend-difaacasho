import React, { useEffect, useRef, useState } from 'react'
import Home2 from '../components/Home2'
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";
import Foter from '../components/Foter';
import Header1 from '../components/Header1';
import { Link } from 'react-router-dom';

const Home = () => {
  // Refs for scroll-triggered animations
  const sectionRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null)
  ];
  
  // Check if sections are in view
  const inViews = sectionRefs.map(ref => useInView(ref, { once: false, margin: "-10%" }));
  
  // Controls for animations
  const controls = sectionRefs.map(() => useAnimation());

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({});

  // Particle animation state
  const [particles, setParticles] = useState([]);

  // Animate when in view
  useEffect(() => {
    inViews.forEach((inView, index) => {
      if (inView) {
        controls[index].start("visible");
      } else {
        controls[index].start("hidden");
      }
    });
  }, [controls, inViews]);

  // Create floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 10 + 5,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  // Open modal with content
  const openModal = (title, content) => {
    setModalContent({ title, content });
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Close modal
  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = 'unset';
  };

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const slideInFromLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const slideInFromRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const slideInFromBottom = {
    hidden: { opacity: 0, y: 100 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const scaleUp = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };
 const imageUrl =
    "https://jthemes.net/themes/f-html/naturix-html/assets/img/slider/slide-1.jpg";

  // 9 grid parts (3x3)
  const gridParts = [
    "polygon(0 0, 33% 0, 33% 33%, 0 33%)", // top-left
    "polygon(33% 0, 66% 0, 66% 33%, 33% 33%)", // top-center
    "polygon(66% 0, 100% 0, 100% 33%, 66% 33%)", // top-right
    "polygon(0 33%, 33% 33%, 33% 66%, 0 66%)", // mid-left
    "polygon(33% 33%, 66% 33%, 66% 66%, 33% 66%)", // center
    "polygon(66% 33%, 100% 33%, 100% 66%, 66% 66%)", // mid-right
    "polygon(0 66%, 33% 66%, 33% 100%, 0 100%)", // bottom-left
    "polygon(33% 66%, 66% 66%, 66% 100%, 33% 100%)", // bottom-center
    "polygon(66% 66%, 100% 66%, 100% 100%, 66% 100%)", // bottom-right
  ];

  //   from me
  
  // Modal content data
  const modalContents = {
    learnMore: {
      title: "About Naturix Organic Farming",
      content: (
        <div className="space-y-4">
          <p>Naturix Farm was established in 2005 with a mission to provide the highest quality organic produce while maintaining sustainable farming practices. Our farm spans over 500 acres of certified organic land, where we grow more than 200 varieties of fruits and vegetables.</p>
          <p>We believe in the power of nature and work in harmony with it. Our farming methods include crop rotation, natural pest control, and composting to maintain soil health and biodiversity. We never use synthetic pesticides, herbicides, or fertilizers.</p>
          <h3 className="text-xl font-semibold mt-6">Our Certifications</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>USDA Organic Certified</li>
            <li>Non-GMO Project Verified</li>
            <li>Fair Trade Certified</li>
            <li>Sustainable Agriculture Network Certified</li>
          </ul>
        </div>
      )
    },
    exploreProducts: {
      title: "Our Organic Product Range",
      content: (
        <div className="space-y-4">
          <p>At Naturix, we offer a wide variety of organic products to meet all your healthy lifestyle needs:</p>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-700">Fresh Produce</h4>
              <p>Seasonal fruits and vegetables harvested at peak ripeness</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-700">Organic Juices</h4>
              <p>Cold-pressed juices with no additives or preservatives</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-700">Dried Fruits</h4>
              <p>Naturally dried with no added sugars or sulfites</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-700">Herbal Teas</h4>
              <p>Hand-picked herbs carefully blended for flavor and wellness</p>
            </div>
          </div>
        </div>
      )
    },
    exploreDrinks: {
      title: "Organic Beverages Collection",
      content: (
        <div className="space-y-4">
          <p>Discover our range of refreshing and nutritious organic beverages, crafted to deliver both exceptional taste and health benefits:</p>
          <div className="mt-6">
            <h4 className="font-semibold text-lg text-green-700">Cold-Pressed Juices</h4>
            <p>Our juices are made using hydraulic press technology that extracts maximum nutrition without heat, preserving enzymes and vitamins.</p>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold text-lg text-green-700">Organic Teas</h4>
            <p>Sourced from certified organic tea gardens, our teas are rich in antioxidants and packaged in sustainable materials.</p>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold text-lg text-green-700">Smoothies</h4>
            <p>Blended with organic fruits, vegetables, and superfoods for a nutrient-dense meal replacement or snack.</p>
          </div>
        </div>
      )
    }
  };

  // Image deconstruction animation
  const ImageDeconstruction = ({ src, alt, className }) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const imageRef = useRef(null);
    
    return (
      <div className="relative overflow-hidden">
        <motion.img
          ref={imageRef}
          src={src}
          alt={alt}
          className={className}
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          onLoad={() => setIsLoaded(true)}
        />
        {isLoaded && (
          <>
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0"
                initial={{ 
                  opacity: 1,
                  clipPath: `polygon(${Math.random() * 100}% ${Math.random() * 100}%, ${Math.random() * 100}% ${Math.random() * 100}%, ${Math.random() * 100}% ${Math.random() * 100}%)`
                }}
                animate={{ 
                  opacity: 0,
                  clipPath: `polygon(${50 + Math.random() * 100}% ${50 + Math.random() * 100}%, ${50 + Math.random() * 100}% ${50 + Math.random() * 100}%, ${50 + Math.random() * 100}% ${50 + Math.random() * 100}%)`,
                  transition: { duration: 1.5, delay: i * 0.05 }
                }}
                style={{
                  backgroundImage: `url(${src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
            ))}
          </>
        )}
      </div>
    );
  };

  return (
    <div className="overflow-hidden"> 
      <Header1/>
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              top: `${particle.y}%`,
              left: `${particle.x}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: particle.id % 3 === 0 ? '#4ade80' : particle.id % 3 === 1 ? '#facc15' : '#7dd3fc',
              opacity: 0.3
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, particle.id % 2 === 0 ? 10 : -10, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.delay
            }}
          />
        ))}
        
        {/* Animated gradient background */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{
            background: [
              'radial-gradient(circle at 20% 30%, #4ade80 0%, transparent 50%)',
              'radial-gradient(circle at 80% 70%, #facc15 0%, transparent 50%)',
              'radial-gradient(circle at 40% 80%, #7dd3fc 0%, transparent 50%)',
              'radial-gradient(circle at 20% 30%, #4ade80 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>
      
      {/* Hero Section with Parallax Effect */}
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Parts */}
      {gridParts.map((clip, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            clipPath: clip,
          }}
          initial={{
            x: i % 3 === 0 ? -300 : i % 3 === 2 ? 300 : 0, // left or right
            y: i < 3 ? -300 : i > 5 ? 300 : 0, // top or bottom
            opacity: 0,
            scale: 1.2,
            rotate: i % 2 === 0 ? -10 : 10,
          }}
          animate={{
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            duration: 1.8,
            delay: i * 0.15,
            ease: "easeOut",
          }}
          whileHover={{
            scale: 1.05,
            transition: { duration: 0.5 },
          }}
        />
      ))}

      {/* Subtle floating overlay effect */}
      <motion.div
        className="absolute inset-0 bg-black/40"
        animate={{ opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Hero Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.5, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold text-green-200 drop-shadow-2xl"
        >
          Organic
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.9, ease: "easeOut" }}
          className="text-3xl md:text-5xl text-white mt-4 font-light"
        >
          Live <span className="font-bold">Organic</span> for Life{" "}
          <span className="font-bold text-green-400">Healthy</span>
        </motion.h2>
      <Link to="/veg">
        <motion.button
          initial={{ opacity: 0, y: 40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 2.3, ease: "easeOut" }}
          whileHover={{
            scale: 1.15,
            backgroundColor: "#22c55e",
            color: "#fff",
            boxShadow: "0 15px 40px rgba(34,197,94,0.8)",
          }}
          whileTap={{ scale: 0.9 }}
          className="bg-white text-lg sm:text-xl mt-8 py-3 px-8 rounded-xl font-semibold border border-green-500 shadow-2xl"
        >
          Shop Now
        </motion.button>
        </Link>
      </div>

      {/* Floating animated shapes */}
      <motion.div
        className="absolute top-1/4 left-1/5 w-12 h-12 rounded-full bg-green-300 opacity-30"
        animate={{ y: [0, 20, 0], x: [0, 15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/3 w-16 h-16 rounded-full bg-yellow-300 opacity-30"
        animate={{ y: [0, -20, 0], x: [0, -15, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Infinite scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center">
          <span className="text-white text-sm mb-2">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-white rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </div>
      
      {/* Category Selection Section */}
      <motion.div 
        ref={sectionRefs[0]}
        variants={staggerContainer}
        initial="hidden"
        animate={controls[0]}
        className="mt-20 flex flex-wrap justify-center lg:justify-evenly items-center gap-6 px-4 relative"
      >
        {/* Animated background shape */}
        <motion.div 
          className="absolute -z-10 top-0 left-0 w-full h-full opacity-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          transition={{ duration: 1 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path 
              fill="none" 
              stroke="#16a34a" 
              strokeWidth="0.5" 
              d="M0,50 Q25,0 50,50 T100,50" 
            />
          </svg>
        </motion.div>
        <Link to="/veg">
        <motion.div variants={staggerItem} className="mt-4 sm:mt-6">
          <motion.button 
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl border border-black py-2 px-5 hover:bg-green-600 hover:text-white text-gray-400 transition-all duration-300"
          >
            organic <span className="text-gray-600 hover:text-white"> fruits</span>
          </motion.button>
        </motion.div>
</Link>
        <motion.div variants={staggerItem} className="mt-4 sm:mt-6">
          <Link to="/veg">
          <motion.button 
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl border py-2 px-5 bg-green-600 text-white transition-all duration-300"
          >
            organic <span className="text-gray-100"> Vegetables</span>
          </motion.button>
          </Link>
        </motion.div>

        <motion.div variants={staggerItem} className="flex flex-col items-center relative">
          <motion.div
            className="absolute inset-0 bg-green-200 rounded-full opacity-20"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.img
            initial={{ rotate: 0 }}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.8 }}
            className="w-14 sm:w-16 lg:w-20 mx-auto relative z-10"
            src="https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/icon-1.png"
            alt=""
          />
          <motion.img
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-28 sm:w-32 lg:w-40 mx-auto mt-2 relative z-10"
            src="https://jthemes.net/themes/f-html/naturix-html/assets/img/logo/logo-1.png"
            alt=""
          />
        </motion.div>

        <motion.div variants={staggerItem} className="mt-4 sm:mt-6">
          <Link to="/veg">
          <motion.button 
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl border border-black py-2 px-5 hover:bg-green-600 hover:text-white text-gray-400 transition-all duration-300"
          >
            organic <span className="text-gray-600 hover:text-white"> dried fruits</span>
          </motion.button>
          </Link>
        </motion.div>

        
        <motion.div variants={staggerItem} className="mt-4 sm:mt-6">
          <Link to="/veg">
          <motion.button 
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl border border-black py-2 px-5 hover:bg-green-600 hover:text-white text-gray-400 transition-all duration-300"
          >
            organic <span className="text-gray-600 hover:text-white"> juices fruits</span>
          </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Products Section */}
      <motion.div 
        ref={sectionRefs[1]}
        variants={staggerContainer}
        initial="hidden"
        animate={controls[1]}
        className="flex flex-wrap justify-center gap-8 lg:justify-evenly mt-16 px-4"
      >
        <motion.div 
          variants={staggerItem}
          whileHover={{ y: -10 }}
          className="group bg-stone-100 w-full sm:w-64 md:w-72 h-96 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-green-300/50 transition-all duration-500 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="h-60 overflow-hidden relative">
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="pt-8 mx-auto transform transition-transform duration-500 group-hover:scale-110 relative z-10"
              src="https://jthemes.net/themes/f-html/naturix-html/assets/img/products/1.png"
              alt="Organic Tomato"
            />
          </div>
          <div className="p-4 text-center relative z-10">
            <h1 className="mt-4 text-xl font-bold text-gray-800">Organic tomato</h1>
            
            <h1 className="text-green-500 text-xl font-bold">$02.00</h1>
            <Link to="/veg">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-3 bg-green-500 text-white py-2 px-6 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              Go Shop
            </motion.button>
            </Link>
          </div>
        </motion.div>

        <motion.div 
          variants={staggerItem}
          whileHover={{ y: -10 }}
          className="group bg-stone-100 w-full sm:w-64 md:w-72 h-96 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-green-300/50 transition-all duration-500 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="h-60 overflow-hidden relative">
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="pt-8 mx-auto transform transition-transform duration-500 group-hover:scale-110 relative z-10"
              src="https://jthemes.net/themes/f-html/naturix-html/assets/img/products/2.png"
              alt="Organic Product"
            />
          </div>
          <div className="p-4 text-center relative z-10">
            <h1 className="mt-4 text-xl font-bold text-gray-800">Organic Product</h1>
            <h1 className="text-green-500 text-xl font-bold">$3.00</h1>
             <Link to="/veg">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-3 bg-green-500 text-white py-2 px-6 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              Go Shop
            </motion.button>
            </Link>
          </div>
        </motion.div>

        <motion.div 
          variants={staggerItem}
          whileHover={{ y: -10 }}
          className="group bg-stone-100 w-full sm:w-64 md:w-72 h-96 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-green-300/50 transition-all duration-500 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="h-60 overflow-hidden relative">
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="pt-8 mx-auto transform transition-transform duration-500 group-hover:scale-110 relative z-10"
              src="https://jthemes.net/themes/f-html/naturix-html/assets/img/products/3.png"
              alt="Organic Product"
            />
          </div>
          <div className="p-4 text-center relative z-10">
            <h1 className="mt-4 text-xl font-bold text-gray-800">Organic Product</h1>
            <h1 className="text-green-500 text-xl font-bold">$2.00</h1>
             <Link to="/veg">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-3 bg-green-500 text-white py-2 px-6 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              Go Shop
            </motion.button>
            </Link>
          </div>
        </motion.div>

        <motion.div 
          variants={staggerItem}
          whileHover={{ y: -10 }}
          className="group bg-stone-100 w-full sm:w-64 md:w-72 h-96 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-green-300/50 transition-all duration-500 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="h-60 overflow-hidden relative">
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="pt-6 mx-auto transform transition-transform duration-500 group-hover:scale-110 relative z-10"
              src="https://jthemes.net/themes/f-html/naturix-html/assets/img/products/4.png"
              alt="Organic Product"
            />
          </div>
          <div className="p-4 text-center relative z-10">
            <h1 className="mt-4 text-xl font-bold text-gray-800">Organic Product</h1>
            <h1 className="text-green-500 text-xl font-bold">$1.00</h1>
            <Link to="/veg">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-3 bg-green-500 text-white py-2 px-6 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              Go Shop
            </motion.button>
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* About Section */}
      <motion.div 
        ref={sectionRefs[2]}
        initial="hidden"
        animate={controls[2]}
        className="bg-stone-100 mt-20 min-h-screen py-16 relative overflow-hidden"
      >
        {/* Animated background elements */}
        <motion.div 
          className="absolute top-10 right-10 w-40 h-40 rounded-full bg-green-200 opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div 
          className="absolute bottom-10 left-10 w-32 h-32 rounded-full bg-yellow-200 opacity-10"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center">
            <motion.div 
              variants={slideInFromLeft}
              className="lg:w-1/2 flex justify-center"
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-6 bg-green-100 rounded-lg opacity-50"
                  animate={{ rotate: [0, 5, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                />
                <img
                  className="max-w-full h-auto relative z-10"
                  src="https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/sec-img-1.png"
                  alt="Organic Farm"
                />
              </div>
            </motion.div>
            
            <motion.div 
              variants={slideInFromRight}
              className="mt-10 lg:mt-0 lg:w-1/2 lg:pl-16 text-center lg:text-left"
            >
              <div className="mb-8">
                <motion.img
                  initial={{ rotate: 0 }}
                  whileInView={{ rotate: 360 }}
                  transition={{ duration: 1 }}
                  className="mx-auto lg:mx-0 mb-4"
                  src="https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/logo-icon.png"
                  alt="Logo Icon"
                />
                <h1 className="text-3xl lg:text-4xl font-light text-gray-800">
                  <span className="font-thin">we are</span> organic farmfood
                </h1>
                <div className="w-40 h-1 bg-green-500 my-4 mx-auto lg:mx-0"></div>
                <p className="text-gray-600 font-serif tracking-wide">
                  ABOUT NATURIX FARMFOOD
                </p>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
                nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat 
                volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation
                ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.
              </p>
              
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "#16a34a",
                  boxShadow: "0 5px 15px rgba(34, 197, 94, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-500 text-white py-3 px-8 rounded-lg font-medium"
                onClick={() => openModal(modalContents.learnMore.title, modalContents.learnMore.content)}
              >
                Learn More
              </motion.button>
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
          >
            {[
              {
                img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/feature-1.png",
                title: "fresh from naturix farm",
                desc: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy"
              },
              {
                img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/feature-2.png",
                title: "fresh from naturix farm",
                desc: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy"
              },
              {
                img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/feature-3.png",
                title: "fresh from naturix farm",
                desc: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy"
              },
              {
                img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/feature-4.png",
                title: "fresh from naturix farm",
                desc: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  className="mx-auto mb-4 relative z-10"
                  src={feature.img}
                  alt={feature.title}
                />
                <h3 className="text-xl font-semibold text-gray-800 mb-3 relative z-10">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4 relative z-10">
                  {feature.desc}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-green-500 font-medium hover:text-green-600 relative z-10"
                  onClick={() => openModal(feature.title, <p>{feature.desc} Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.</p>)}
                >
                  Read More →
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-16 flex justify-center"
          >
            <img
              className="max-w-full"
              src="https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/feature.png"
              alt="Organic Features"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Stats & Categories Section */}
      <motion.div 
        ref={sectionRefs[3]}
        variants={staggerContainer}
        initial="hidden"
        animate={controls[3]}
        className="py-20 bg-white relative overflow-hidden"
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="circles" x="0" y="0" width="0.1" height="0.1">
              <circle cx="5" cy="5" r="2" fill="#16a34a" />
            </pattern>
            <rect x="0" y="0" width="100" height="100" fill="url(#circles)" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full lg:w-2/5">
              {[
                {
                  img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/organic-1.png",
                  title: "Organic fruits",
                  count: "52 items"
                },
                {
                  img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/organic-2.png",
                  title: "Fresh Vegetables",
                  count: "62 items"
                },
                {
                  img: "http://jthemes.net/themes/f-html/naturix-html/assets/img/extra/organic-3.png",
                  title: "Organic breads",
                  count: "52 items"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                  }}
                  className="bg-stone-100 p-6 rounded-xl text-center transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-green-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    className="mx-auto mb-4 relative z-10"
                    src={item.img}
                    alt={item.title}
                  />
                  <div className="w-10 h-0.5 bg-gray-400 mx-auto my-3 relative z-10"></div>
                  <h3 className="font-bold text-green-600 relative z-10">{item.title}</h3>
                  <p className="font-serif text-gray-600 relative z-10">{item.count}</p>
                </motion.div>
              ))}
            </div>

            <motion.div 
              variants={slideInFromRight}
              className="w-full lg:w-2/5 text-center lg:text-left"
            >
              <p className="text-gray-500 uppercase tracking-wider mb-2">FRESH FROM OUR FARM</p>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                <span className="font-normal">220+</span> fruits, vegetables & lot more
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy 
                nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut 
                wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit 
                lobortis nisl ut aliquip ex ea commodo consequat.
              </p>
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "#16a34a",
                  boxShadow: "0 5px 15px rgba(34, 197, 94, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-500 text-white py-3 px-8 rounded-lg font-medium"
                onClick={() => openModal(modalContents.exploreProducts.title, modalContents.exploreProducts.content)}
              >
                Explore Products
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Juices & Teas Section */}
      <motion.div 
        ref={sectionRefs[4]}
        variants={staggerContainer}
        initial="hidden"
        animate={controls[4]}
        className="py-20 bg-stone-50 relative overflow-hidden"
      >
        {/* Animated background elements */}
        <motion.div 
          className="absolute top-0 left-0 w-64 h-64 bg-green-100 rounded-full opacity-10"
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-48 h-48 bg-yellow-100 rounded-full opacity-10"
          animate={{
            x: [0, -15, 0],
            y: [0, 15, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row-reverse justify-between items-center gap-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full lg:w-2/5">
              {[
                {
                  img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/organic-4.png",
                  title: "Organic Juices",
                  count: "38 items"
                },
                {
                  img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/organic-5.png",
                  title: "Organic Teas",
                  count: "24 items"
                },
                {
                  img: "https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/organic-6.png",
                  title: "Organic Smoothies",
                  count: "31 items"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                  }}
                  className="bg-white p-6 rounded-xl text-center transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    className="mx-auto mb-4 relative z-10"
                    src={item.img}
                    alt={item.title}
                  />
                  <div className="w-10 h-0.5 bg-gray-400 mx-auto my-3 relative z-10"></div>
                  <h3 className="font-bold text-green-600 relative z-10">{item.title}</h3>
                  <p className="font-serif text-gray-600 relative z-10">{item.count}</p>
                </motion.div>
              ))}
            </div>

            <motion.div 
              variants={slideInFromLeft}
              className="w-full lg:w-2/5 text-center lg:text-left"
            >
              <p className="text-gray-500 uppercase tracking-wider mb-2">REFRESHING & HEALTHY</p>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                <span className="font-normal">115+</span> organic juices and organic tea
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy 
                nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut 
                wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit 
                lobortis nisl ut aliquip ex ea commodo consequat.
              </p>
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "#16a34a",
                  boxShadow: "0 5px 15px rgba(34, 197, 94, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-500 text-white py-3 px-8 rounded-lg font-medium"
                onClick={() => openModal(modalContents.exploreDrinks.title, modalContents.exploreDrinks.content)}
              >
                Explore Drinks
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Additional Components */}
      <Home2/>
      
      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold text-green-700">{modalContent.title}</h3>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                    onClick={closeModal}
                  >
                    &times;
                  </motion.button>
                </div>
                <div className="prose max-w-none">
                  {modalContent.content}
                </div>
                <div className="mt-6 flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-green-500 text-white py-2 px-6 rounded-lg"
                    onClick={closeModal}
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className='mt-20 bg-gray-100'
      >
        <Foter/>
      </motion.div>
    </div>
  )
}

export default Home 