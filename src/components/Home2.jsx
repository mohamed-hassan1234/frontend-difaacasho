import React, { useRef, useEffect, useState } from 'react'
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";

const Home2 = () => {
  // Refs for scroll-triggered animations
  const sectionRefs = [
    useRef(null),
    useRef(null),
    useRef(null)
  ];
  
  // Check if sections are in view
  const inViews = sectionRefs.map(ref => useInView(ref, { once: false, margin: "-15%" }));
  
  // Controls for animations
  const controls = sectionRefs.map(() => useAnimation());

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({});

  // Particle effects state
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
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 10 + 2,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
      color: i % 3 === 0 ? '#4ade80' : i % 3 === 1 ? '#facc15' : '#7dd3fc'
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

  // Create floating letters effect
  const FloatingLetters = ({ text, className }) => {
    const letters = text.split('');
    
    return (
      <div className={className}>
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            className="inline-block"
            initial={{ opacity: 0, y: 50, rotate: -10 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              rotate: 0,
              transition: {
                delay: index * 0.05,
                type: "spring",
                stiffness: 200,
                damping: 12
              }
            }}
            whileHover={{
              y: -10,
              scale: 1.2,
              color: "#16a34a",
              transition: { duration: 0.3 }
            }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        ))}
      </div>
    );
  };

  // Create exploding image effect
  const ExplodingImage = ({ src, alt, className }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
      <div className={`relative overflow-hidden ${className}`}>
        {/* Main image with hover effect */}
        <motion.img 
          src={src} 
          alt={alt}
          className="w-full h-auto relative z-10"
          initial={{ scale: 1 }}
          whileHover={{ 
            scale: 1.05,
            transition: { duration: 0.5 }
          }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        />
        
        {/* Image fragments that fly out on hover */}
        <AnimatePresence>
          {isHovered && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 z-0"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: 1,
                    transition: { delay: i * 0.1 }
                  }}
                  exit={{ opacity: 0 }}
                >
                  <motion.img 
                    src={src} 
                    alt=""
                    className="absolute w-full h-auto"
                    style={{
                      clipPath: `polygon(${i * 12.5}% 0%, ${(i + 1) * 12.5}% 0%, ${(i + 1) * 12.5}% 100%, ${i * 12.5}% 100%)`
                    }}
                    initial={{ 
                      x: 0, 
                      y: 0,
                      rotate: 0
                    }}
                    animate={{ 
                      x: [0, (i % 2 === 0 ? 1 : -1) * 50],
                      y: [0, (i % 3 === 0 ? 1 : -1) * 30],
                      rotate: (i % 2 === 0 ? 1 : -1) * 15,
                      transition: {
                        duration: 1,
                        ease: "easeOut"
                      }
                    }}
                  />
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>
      </div>
    );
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

  const rotateIn = {
    hidden: { opacity: 0, rotate: -180 },
    visible: { 
      opacity: 1, 
      rotate: 0,
      transition: { duration: 1, ease: "easeOut" }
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

  // 3D flip animation variant
  const flip3D = {
    hidden: { 
      opacity: 0,
      rotateX: 90,
      y: 50
    },
    visible: {
      opacity: 1,
      rotateX: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  // Modal content data
  const modalContents = {
    premiumQuality: {
      title: "Premium Quality Standards",
      content: (
        <div className="space-y-4">
          <p>Our premium quality standards ensure that every product meets the highest criteria for organic certification. We implement rigorous testing protocols at every stage of production.</p>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-green-50 p-3 rounded-lg">
              <h4 className="font-semibold text-green-700">Soil Testing</h4>
              <p className="text-sm">Regular analysis to ensure nutrient-rich, chemical-free soil</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <h4 className="font-semibold text-green-700">Harvest Timing</h4>
              <p className="text-sm">Picked at peak ripeness for maximum flavor and nutrition</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <h4 className="font-semibold text-green-700">Packaging</h4>
              <p className="text-sm">Eco-friendly materials that preserve freshness</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <h4 className="font-semibold text-green-700">Delivery</h4>
              <p className="text-sm">Temperature-controlled transport from farm to table</p>
            </div>
          </div>
        </div>
      )
    },
    alwaysFresh: {
      title: "Always Fresh Guarantee",
      content: (
        <div className="space-y-4">
          <p>Our Always Fresh guarantee means that we deliver products within 24 hours of harvest. We use advanced cold chain technology to preserve the natural freshness of our produce.</p>
          <div className="mt-6">
            <h4 className="font-semibold text-lg text-green-700">Harvest to Table Timeline</h4>
            <div className="flex justify-between mt-3">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="font-bold text-green-700">1-4h</span>
                </div>
                <p className="text-sm mt-2">Harvesting</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="font-bold text-green-700">2h</span>
                </div>
                <p className="text-sm mt-2">Quality Check</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="font-bold text-green-700">4-8h</span>
                </div>
                <p className="text-sm mt-2">Packaging</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="font-bold text-green-700">12h</span>
                </div>
                <p className="text-sm mt-2">Delivery</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    natural: {
      title: "100% Natural Certification",
      content: (
        <div className="space-y-4">
          <p>Our 100% Natural certification means we never use synthetic pesticides, herbicides, or fertilizers. We rely on natural methods to grow healthy, nutrient-dense produce.</p>
          <div className="mt-6">
            <h4 className="font-semibold text-lg text-green-700">Natural Farming Techniques</h4>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>Companion planting to naturally repel pests</li>
              <li>Beneficial insects for natural pest control</li>
              <li>Compost and manure for soil fertility</li>
              <li>Crop rotation to maintain soil health</li>
              <li>Natural water management systems</li>
            </ul>
          </div>
        </div>
      )
    },
    organicGuarantee: {
      title: "100% Organic Guarantee",
      content: (
        <div className="space-y-4">
          <p>Our organic guarantee means every product is certified by the highest organic standards. We go beyond certification to ensure true organic integrity from seed to shelf.</p>
          <div className="mt-6">
            <h4 className="font-semibold text-lg text-green-700">Certification Standards</h4>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-green-50 p-3 rounded-lg">
                <h4 className="font-semibold text-green-700">USDA Organic</h4>
                <p className="text-sm">Certified to USDA organic standards</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <h4 className="font-semibold text-green-700">EU Organic</h4>
                <p className="text-sm">Meets European Union organic regulations</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <h4 className="font-semibold text-green-700">Non-GMO</h4>
                <p className="text-sm">Verified non-GMO project status</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <h4 className="font-semibold text-green-700">Sustainable</h4>
                <p className="text-sm">Sustainable farming practices certified</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    superHealthy: {
      title: "Super Healthy Nutrition",
      content: (
        <div className="space-y-4">
          <p>Our super healthy products are packed with essential vitamins, minerals, and antioxidants. We prioritize nutrient density in everything we grow.</p>
          <div className="mt-6">
            <h4 className="font-semibold text-lg text-green-700">Nutritional Advantages</h4>
            <div className="mt-4 space-y-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-700">+27%</span>
                </div>
                <p>Higher antioxidant levels than conventional produce</p>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-700">+18%</span>
                </div>
                <p>More vitamin C in our organic fruits</p>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-700">-0%</span>
                </div>
                <p>No synthetic pesticide residues</p>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-700">+15%</span>
                </div>
                <p>Higher mineral content in our vegetables</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    bestQuality: {
      title: "Best Quality Assurance",
      content: (
        <div className="space-y-4">
          <p>Our best quality assurance program involves multiple checkpoints to ensure only the finest products reach our customers. We reject up to 30% of harvest that doesn't meet our strict standards.</p>
          <div className="mt-6">
            <h4 className="font-semibold text-lg text-green-700">Quality Checkpoints</h4>
            <div className="space-y-4 mt-4">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <span className="text-green-700 font-bold">1</span>
                </div>
                <p>Visual inspection for color, size, and appearance</p>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <span className="text-green-700 font-bold">2</span>
                </div>
                <p>Taste testing by our expert quality panel</p>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <span className="text-green-700 font-bold">3</span>
                </div>
                <p>Laboratory testing for nutritional content</p>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <span className="text-green-700 font-bold">4</span>
                </div>
                <p>Freshness verification through advanced technology</p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-white to-stone-100 overflow-hidden relative">
      {/* Animated background elements */}
      <motion.div 
        className="absolute left-0 top-0 w-72 h-72 bg-green-100 rounded-full opacity-20 blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute right-0 bottom-0 w-96 h-96 bg-yellow-100 rounded-full opacity-20 blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      
      {/* Floating particles */}
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            top: `${particle.y}%`,
            left: `${particle.x}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: particle.color,
            opacity: 0.3
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, particle.id % 2 === 0 ? 10 : -10, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay
          }}
        />
      ))}
      
      {/* section 1 */}
      <motion.div 
        ref={sectionRefs[0]}
        variants={staggerContainer}
        initial="hidden"
        animate={controls[0]}
        className='flex flex-col md:flex-row justify-center items-center text-center md:text-left px-4 py-10 relative z-10'
      >
        {/* Image */}
        <motion.div 
          className='mb-6 md:mb-0 md:mr-10 relative'
          variants={rotateIn}
        >
          <motion.div 
            className="absolute -inset-6 bg-green-100 rounded-full opacity-30"
            animate={{ rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.img 
            className='mx-auto md:ml-24 w-28 sm:w-36 md:w-44 lg:w-52 relative z-10' 
            src="https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/icon-2.png" 
            alt="farm icon" 
            whileHover={{ 
              scale: 1.2,
              rotate: 360,
              transition: { duration: 0.6 }
            }}
          />
        </motion.div>

        {/* Text with floating letters */}
        <motion.div 
          variants={slideInFromRight}
        >
          <FloatingLetters 
            text="we are organic farmfood" 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4"
          />
          <motion.h1 
            className='text-base sm:text-lg md:text-xl font-thin mt-4 md:ml-20 text-gray-600 tracking-widest'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            whileHover={{
              scale: 1.05,
              color: "#16a34a",
              transition: { duration: 0.3 }
            }}
          >
            FEATURES NATURIX FARMFOOD
          </motion.h1>
        </motion.div>
      </motion.div>
      {/* section 1 dhmaad */}
      
      {/* section 2 */}
      <motion.div 
        ref={sectionRefs[1]}
        variants={staggerContainer}
        initial="hidden"
        animate={controls[1]}
        className='flex flex-col lg:flex-row justify-center items-center gap-8 px-4 relative z-10'
      >
        {/* Left features */}
        <motion.div 
          variants={staggerContainer}
          className="space-y-12"
        >
          {[
            {
              title: "Premium Quality",
              desc: "Lorem ipsum dolor sit amet, consectuer adipiscing elit, sed diam nonummy",
              icon: "https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/quality-1.png",
              delay: 0,
              modalKey: "premiumQuality"
            },
            {
              title: "Always Fresh",
              desc: "Lorem ipsum dolor sit amet, consectuer adipiscing elit, sed diam nonummy",
              icon: "https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/quality-2.png",
              delay: 0.2,
              modalKey: "alwaysFresh"
            },
            {
              title: "100% Natural",
              desc: "Lorem ipsum dolor sit amet, consectuer adipiscing elit, sed diam nonummy",
              icon: "https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/quality-3.png",
              delay: 0.4,
              modalKey: "natural"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              variants={flip3D}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group flex flex-col sm:flex-row gap-6 items-center sm:items-start p-6 rounded-2xl bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden cursor-pointer border border-white"
              onClick={() => openModal(modalContents[feature.modalKey].title, modalContents[feature.modalKey].content)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="order-2 sm:order-1 text-center sm:text-left relative z-10">
                <motion.h1 
                  className='font-bold text-lg text-gray-800 group-hover:text-green-600 transition-colors duration-300'
                  whileHover={{ 
                    x: 5,
                    transition: { duration: 0.2 }
                  }}
                >
                  {feature.title}
                </motion.h1>
                <p className='text-gray-600 mt-2'>{feature.desc}</p>
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-green-500 font-medium mt-2 flex items-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  Learn more <span className="ml-1">→</span>
                </motion.button>
              </div>
              <motion.div 
                className='bg-green-50 w-20 h-20 rounded-full flex justify-center items-center group-hover:bg-green-100 transition-colors duration-300 order-1 sm:order-2 relative z-10 shadow-md'
                whileHover={{ 
                  scale: 1.1,
                  rotate: 360,
                  transition: { duration: 0.6 }
                }}
              >
                <motion.img 
                  src={feature.icon} 
                  alt="" 
                  whileHover={{ 
                    scale: 1.2,
                    transition: { duration: 0.3 }
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Center image with exploding effect */}
        <motion.div 
          className='mt-8 lg:mt-0 relative'
          variants={scaleUp}
        >
          <motion.div 
            className="absolute -inset-8 bg-green-100 rounded-full opacity-30"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <ExplodingImage 
            src="https://jthemes.net/themes/f-html/naturix-html/assets/img/extra/quality-1.png" 
            alt="Quality organic food"
            className="max-w-full h-auto relative z-10"
          />
        </motion.div>

        {/* Right features */}
        <motion.div 
          variants={staggerContainer}
          className="space-y-12"
        >
          {[
            {
              title: "100% Organic Guarantee",
              desc: "Lorem ipsum dolor sit amet, consectuer adipiscing elit, sed diam nonummy",
              icon: "https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/quality-4.png",
              delay: 0,
              modalKey: "organicGuarantee"
            },
            {
              title: "Super Healthy",
              desc: "Lorem ipsum dolor sit amet, consectuer adipiscing elit, sed diam nonummy",
              icon: "https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/quality-5.png",
              delay: 0.2,
              modalKey: "superHealthy"
            },
            {
              title: "Best Quality",
              desc: "Lorem ipsum dolor sit amet, consectuer adipiscing elit, sed diam nonummy",
              icon: "https://jthemes.net/themes/f-html/naturix-html/assets/img/icons/quality-6.png",
              delay: 0.4,
              modalKey: "bestQuality"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              variants={flip3D}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group flex flex-col sm:flex-row gap-6 items-center sm:items-start p-6 rounded-2xl bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden cursor-pointer border border-white"
              onClick={() => openModal(modalContents[feature.modalKey].title, modalContents[feature.modalKey].content)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <motion.div 
                className='bg-green-50 w-20 h-20 rounded-full flex justify-center items-center group-hover:bg-green-100 transition-colors duration-300 relative z-10 shadow-md'
                whileHover={{ 
                  scale: 1.1,
                  rotate: -360,
                  transition: { duration: 0.6 }
                }}
              >
                <motion.img 
                  src={feature.icon} 
                  alt="" 
                  whileHover={{ 
                    scale: 1.2,
                    transition: { duration: 0.3 }
                  }}
                />
              </motion.div>
              <div className="text-center sm:text-left relative z-10">
                <motion.h1 
                  className='font-bold text-lg text-gray-800 group-hover:text-green-600 transition-colors duration-300'
                  whileHover={{ 
                    x: 5,
                    transition: { duration: 0.2 }
                  }}
                >
                  {feature.title}
                </motion.h1>
                <p className='text-gray-600 mt-2'>{feature.desc}</p>
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-green-500 font-medium mt-2 flex items-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  Learn more <span className="ml-1">→</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      {/* section 2 dhamaad */}

      {/* Interactive floating elements */}
      <motion.div 
        className="absolute left-1/4 top-1/4 w-6 h-6 rounded-full bg-green-300 opacity-40 cursor-pointer"
        animate={{
          y: [0, 20, 0],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        whileHover={{
          scale: 2,
          opacity: 0.8,
          transition: { duration: 0.3 }
        }}
      />
      <motion.div 
        className="absolute right-1/3 top-2/3 w-8 h-8 rounded-full bg-yellow-300 opacity-40 cursor-pointer"
        animate={{
          y: [0, -15, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        whileHover={{
          scale: 2,
          opacity: 0.8,
          transition: { duration: 0.3 }
        }}
      />
      <motion.div 
        className="absolute left-1/3 bottom-1/4 w-10 h-10 rounded-full bg-orange-300 opacity-40 cursor-pointer"
        animate={{
          y: [0, 15, 0],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        whileHover={{
          scale: 2,
          opacity: 0.8,
          transition: { duration: 0.3 }
        }}
      />

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <motion.h3 
                    className="text-2xl font-bold text-green-700"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {modalContent.title}
                  </motion.h3>
                  <motion.button
                    whileHover={{ scale: 1.2, rotate: 90, backgroundColor: "#ef4444", color: "white" }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700 text-2xl transition-colors"
                    onClick={closeModal}
                  >
                    &times;
                  </motion.button>
                </div>
                <motion.div 
                  className="prose max-w-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {modalContent.content}
                </motion.div>
                <div className="mt-8 flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "#15803d" }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-green-500 text-white py-3 px-8 rounded-lg font-medium shadow-md hover:shadow-lg transition-shadow"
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
    </div>
  )
}

export default Home2