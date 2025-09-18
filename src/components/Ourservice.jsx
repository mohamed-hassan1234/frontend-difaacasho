import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header1 from './Header1';
import { Link } from 'react-router-dom';

const Ourservice = () => {
  const [currentService, setCurrentService] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  // Start auto-rotation of services
  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length);
    }, 6000);
  };

  // Stop auto-rotation
  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (isAutoPlaying) {
      startAutoPlay();
    }
    
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAutoPlaying]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const services = [
    {
      title: "Premium Organic Selection",
      description: "Hand-picked, certified organic produce delivered directly from local farms to your table. Experience the freshness difference that only nature can provide with our carefully curated selection of the world's finest organic foods.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b3JnYW5pYyUyMGZvb2R8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=1200&q=80",
      icon: "🌿",
      color: "from-emerald-500/20 to-teal-500/20",
      buttonText: "Explore Selection",
      buttonAction: () => alert("Exploring our premium organic selection!")
    },
    {
      title: "Farm to Table Delivery",
      description: "Our hyper-fast delivery ensures your organic goods maintain maximum nutritional value and taste. We've revolutionized the supply chain to bring you farm-fresh produce in record time, preserving all the natural goodness.",
      image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8b3JnYW5pYyUyMGZvb2R8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=1200&q=80",
      icon: "🚚",
      color: "from-amber-500/20 to-orange-500/20",
      buttonText: "Schedule Delivery",
      buttonAction: () => alert("Scheduling your farm-to-table delivery!")
    },
    {
      title: "Organic Cooking Classes",
      description: "Learn to create delicious, nutrient-packed meals with our expert chefs in virtual and in-person classes. Discover the art of transforming simple organic ingredients into culinary masterpieces that delight all senses.",
      image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG9yZ2FuaWMlMjBmb29kfGVufDB8fDB8fHww&auto=format&fit=crop&w=1200&q=80",
      icon: "👨‍🍳",
      color: "from-rose-500/20 to-pink-500/20",
      buttonText: "View Classes",
      buttonAction: () => alert("Viewing our organic cooking classes!")
    },
    {
      title: "Custom Organic Meal Plans",
      description: "Personalized nutrition plans tailored to your health goals, using only the finest organic ingredients. Our nutrition experts craft bespoke meal strategies that align with your lifestyle and wellness objectives.",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG9yZ2FuaWMlMjBmb29kfGVufDB8fDB8fHww&auto=format&fit=crop&w=1200&q=80",
      icon: "📋",
      color: "from-violet-500/20 to-purple-500/20",
      buttonText: "Create Plan",
      buttonAction: () => alert("Creating your custom organic meal plan!")
    }
  ];

  // Floating particles background component
  const FloatingParticles = () => {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-70"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{
              x: [null, Math.random() * 100 + '%'],
              y: [null, Math.random() * 100 + '%'],
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
            style={{
              width: Math.random() * 25 + 10 + 'px',
              height: Math.random() * 25 + 10 + 'px',
              background: `radial-gradient(circle, 
                ${i % 4 === 0 ? 'rgba(110, 231, 183, 0.5)' : 
                 i % 4 === 1 ? 'rgba(253, 230, 138, 0.5)' : 
                 i % 4 === 2 ? 'rgba(251, 207, 232, 0.5)' : 
                 'rgba(196, 181, 253, 0.5)'} 0%, transparent 70%)`
            }}
          />
        ))}
      </div>
    );
  };

  // Navigation controls with play/pause functionality
  const NavigationControls = () => (
    <div className="flex items-center justify-center space-x-4 mt-8">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
        className="p-3 rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors"
        aria-label={isAutoPlaying ? "Pause auto-rotation" : "Play auto-rotation"}
      >
        {isAutoPlaying ? '⏸️' : '▶️'}
      </motion.button>
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setCurrentService((currentService - 1 + services.length) % services.length)}
        className="p-3 rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors"
        aria-label="Previous service"
      >
        ◀️
      </motion.button>
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setCurrentService((currentService + 1) % services.length)}
        className="p-3 rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors"
        aria-label="Next service"
      >
        ▶️
      </motion.button>
    </div>
  );

  return (
    <>
      <Header1 />
      <div 
        ref={containerRef}
        className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 py-16 px-4 overflow-hidden relative"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(110, 231, 183, 0.1) 0%, transparent 25%)`
        }}
      >
        {/* Animated background elements */}
        <FloatingParticles />
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Animated Title with stunning effects */}
          <motion.div 
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, type: "spring", damping: 10 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0.9, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="inline-block"
            >
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-emerald-900 mb-6 relative">
                <motion.span
                  initial={{ backgroundPosition: '0% 50%' }}
                  animate={{ backgroundPosition: '100% 50%' }}
                  transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
                  className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-teal-500 to-green-600"
                >
                  Our Organic Services
                </motion.span>
                <motion.div 
                  className="absolute -inset-4 bg-emerald-400/10 blur-3xl -z-10 rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity
                  }}
                />
              </h2>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-xl md:text-2xl text-emerald-700 max-w-4xl mx-auto mt-8 leading-relaxed"
            >
              Experience the future of organic living with our revolutionary services designed to transform your health and wellbeing. We're redefining what it means to eat clean and live well.
            </motion.p>
          </motion.div>

          {/* Main Content with spectacular layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            {/* Spectacular Service Showcase */}
            <motion.div 
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="relative h-[500px] lg:h-[600px] rounded-4xl overflow-hidden shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentService}
                  initial={{ opacity: 0, scale: 1.1, rotate: -1 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.95, rotate: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${services[currentService].color} opacity-50`} />
                  <img 
                    src={services[currentService].image} 
                    alt={services[currentService].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                    <motion.div
                      initial={{ opacity: 0, y: 40, scale: 0.5 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.7, delay: 0.4 }}
                      className="text-5xl mb-4 inline-block"
                    >
                      {services[currentService].icon}
                    </motion.div>
                    <motion.h3 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.5 }}
                      className="text-3xl md:text-4xl font-bold mb-4"
                    >
                      {services[currentService].title}
                    </motion.h3>
                    <motion.p 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.6 }}
                      className="text-lg md:text-xl opacity-90 mb-6"
                    >
                      {services[currentService].description}
                    </motion.p>
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 255, 255, 0.3)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={services[currentService].buttonAction}
                      className="self-start bg-white text-emerald-800 font-semibold py-3 px-8 rounded-xl transition-all duration-300"
                    >
                      {services[currentService].buttonText}
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Advanced Navigation Dots */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4 z-10">
                {services.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentService(index)}
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-4 h-4 rounded-full transition-all duration-300 relative ${
                      index === currentService ? 'bg-emerald-300' : 'bg-white/60'
                    }`}
                    aria-label={`View ${services[index].title}`}
                  >
                    {index === currentService && (
                      <motion.div 
                        className="absolute -inset-2 bg-emerald-400/30 rounded-full"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Interactive Services List */}
            <div className="space-y-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 1 }}
                  whileHover={{ 
                    scale: 1.03, 
                    rotate: index === currentService ? 0 : index % 2 === 0 ? 0.5 : -0.5,
                  }}
                  className={`p-8 rounded-3xl cursor-pointer transition-all duration-500 backdrop-blur-sm ${
                    index === currentService 
                      ? 'bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-2xl' 
                      : 'bg-white/90 text-emerald-900 shadow-xl hover:shadow-2xl'
                  }`}
                  onClick={() => setCurrentService(index)}
                  onMouseEnter={() => stopAutoPlay()}
                  onMouseLeave={() => isAutoPlaying && startAutoPlay()}
                >
                  <div className="flex items-start space-x-6">
                    <motion.span 
                      className="text-4xl"
                      whileHover={{ rotate: 15, scale: 1.2 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {service.icon}
                    </motion.span>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                      <p className={index === currentService ? 'text-emerald-100' : 'text-emerald-700'}>
                        {service.description}
                      </p>
                      <motion.div 
                        className={`mt-4 h-1 rounded-full ${index === currentService ? 'bg-emerald-300' : 'bg-emerald-500'}`}
                        initial={{ width: 0 }}
                        animate={{ width: index === currentService ? '100%' : '30%' }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <NavigationControls />
            </div>
          </div>

          {/* Amazing Stats Section */}
          <motion.div 
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24"
          >
            {[
              { number: "98%", label: "Organic Purity", icon: "✅" },
              { number: "2500+", label: "Happy Families", icon: "😊" },
              { number: "24h", label: "Fresh Delivery", icon: "⚡" },
              { number: "100%", label: "Satisfaction Guarantee", icon: "🌟" }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white/80 backdrop-blur-md p-8 rounded-3xl text-center shadow-xl hover:shadow-2xl border border-emerald-200/30"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 1.7, type: "spring" }}
                  className="text-3xl mb-4"
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 1.9, type: "spring" }}
                  className="text-4xl md:text-5xl font-bold text-emerald-700 mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-emerald-600 font-medium text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Mind-blowing CTA Section */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2 }}
            className="text-center relative"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 1, -1, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -inset-8 bg-gradient-to-r from-emerald-400/20 via-teal-400/20 to-green-400/20 blur-3xl rounded-full -z-10"
            />
            
            <h3 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-8">
              Ready to Transform Your Life with Organic Excellence?
            </h3>
            
            <motion.button 
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 30px rgba(16, 185, 129, 0.5)"
              }}
              whileTap={{ scale: 0.95 }}
              
              className="relative bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold py-5 px-16 rounded-2xl text-xl transition-all duration-300 shadow-2xl overflow-hidden group"
            >
            <Link to="/veg"> <span className="relative z-10">Begin Your Organic Journey</span></Link> 
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-teal-500 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.8 }}
              />
            </motion.button>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 2.5 }}
              className="text-emerald-700 mt-6 text-lg"
            >
              Join thousands of health-conscious individuals today!
            </motion.p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Ourservice;