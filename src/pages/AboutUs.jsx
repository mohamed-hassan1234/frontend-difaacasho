import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Header1 from "../components/Header1";
import imageone from "../images/zaki.jpeg";
import imageTwo from "../images/feysal.jpeg";
import moha from "../images/moha.png";
import abdihakim from "../images/abdihakim.jpeg"

export default function About() {
  // Refs for scroll-triggered animations
  const missionRef = useRef(null);
  const statsRef = useRef(null);
  const teamRef = useRef(null);
  const isMissionInView = useInView(missionRef, { once: true, amount: 0.5 });
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.5 });
  const isTeamInView = useInView(teamRef, { once: true, amount: 0.5 });
  
  // State for team card interactions
  const [activeCard, setActiveCard] = useState(null);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  // Parallax effects
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  
  // Custom cursor effect
  useEffect(() => {
    const moveCursor = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', moveCursor);
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);
  
  // Floating animation variants
  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Handle contact button click
  const handleContactClick = () => {
    window.location.href = "/contact";
  };

  // Handle team card click
  const handleCardClick = (index) => {
    if (activeCard === index) {
      setActiveCard(null);
    } else {
      setActiveCard(index);
    }
  };

  return (
    <>
      <Header1/>
      {/* Custom animated cursor */}
      <motion.div 
        className="fixed hidden md:block w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 mix-blend-difference pointer-events-none z-50"
        animate={{
          x: cursorPosition.x - 16,
          y: cursorPosition.y - 16,
          scale: isHovering ? 1.5 : 1
        }}
        transition={{ type: "spring", damping: 10, stiffness: 100 }}
      />
      
      <main 
        className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 overflow-hidden"
        onMouseEnter={() => setIsHovering(false)}
      >
        {/* Enhanced Hero with particle effects and 3D text */}
        <section className="relative bg-gradient-to-br from-emerald-900 to-green-800 h-screen flex items-center justify-center overflow-hidden">
          {/* Animated background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: Math.random() * 20 + 5,
                  height: Math.random() * 20 + 5,
                  background: `rgba(255, 255, 255, ${Math.random() * 0.2})`,
                }}
                animate={{
                  y: [0, -100, -200],
                  x: [0, Math.random() * 100 - 50, 0],
                  opacity: [0, 0.8, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  delay: Math.random() * 5,
                }}
              />
            ))}
          </div>
          
          {/* Animated gradient overlay */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-emerald-800/30 via-transparent to-green-900/40"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
          />
          
          {/* Animated floating elements */}
          <motion.div 
            className="absolute top-1/4 left-1/4 w-12 h-12 rounded-full bg-green-300 opacity-30"
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/3 right-1/3 w-20 h-20 rounded-full bg-yellow-300 opacity-20"
            animate={{
              y: [0, 30, 0],
              x: [0, -30, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <div className="relative text-center text-white px-6 z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6"
              style={{ 
                fontFamily: "'Playfair Display', serif",
                textShadow: "0 5px 15px rgba(0,0,0,0.3)",
                background: "linear-gradient(to right, #86efac, #4ade80, #22c55e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-300">Naturix</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="max-w-3xl mx-auto"
            >
              <p className="text-xl md:text-3xl font-light mb-8 leading-relaxed">
                Fresh organic fruits and vegetables delivered with care. Sustainable, healthy, and delicious.
              </p>
              
              <motion.button
                onClick={handleContactClick}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(34, 197, 94, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="inline-block px-10 py-4 bg-gradient-to-r from-green-600 to-green-500 rounded-full font-semibold text-lg shadow-2xl relative overflow-hidden group"
              >
                <span className="relative z-10">Contact Us</span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
              </motion.button>
            </motion.div>
          </div>
          
          {/* Animated scroll indicator */}
          <motion.div 
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <motion.div 
                className="w-1 h-3 bg-white rounded-full mt-2"
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </section>

        {/* Mission / Vision with advanced animations */}
        <section ref={missionRef} className="max-w-6xl mx-auto px-6 py-20 md:py-28 relative">
          {/* Background decorative elements */}
          <motion.div 
            className="absolute -left-20 top-40 w-40 h-40 bg-green-200 rounded-full blur-xl opacity-30"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -right-20 bottom-40 w-48 h-48 bg-yellow-200 rounded-full blur-xl opacity-30"
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -30, 0],
            }}
            transition={{ duration: 18, repeat: Infinity }}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.h2 
                className="text-4xl font-bold text-green-800 mb-6"
                initial={{ opacity: 0 }}
                animate={isMissionInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Our Mission
              </motion.h2>
              <motion.p 
                className="text-lg text-gray-700 leading-relaxed mb-10"
                initial={{ opacity: 0 }}
                animate={isMissionInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Provide high-quality organic produce while supporting sustainable farming and local growers.
              </motion.p>
              
              <motion.h3 
                className="text-3xl font-semibold text-green-800 mb-6"
                initial={{ opacity: 0 }}
                animate={isMissionInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                Our Vision
              </motion.h3>
              <motion.p 
                className="text-lg text-gray-700 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={isMissionInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                A healthier world with fresh, natural food accessible for everyone.
              </motion.p>
            </motion.div>

            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {[
                { title: "Quality First", desc: "Hand-picked & inspected.", icon: "✅" },
                { title: "Sustainable Farming", desc: "Eco-friendly methods with local farmers.", icon: "🌱" },
                { title: "Fresh Delivery", desc: "From farm to table in 24 hours.", icon: "🚚" },
                { title: "Community Focus", desc: "Supporting local economies.", icon: "🤝" }
              ].map((m, i) => (
                <motion.div 
                  key={m.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.2 }}
                  whileHover={{ 
                    scale: 1.03,
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="p-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-green-100 flex items-start group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                  <div className="text-4xl mr-4 bg-green-100 p-3 rounded-xl z-10">{m.icon}</div>
                  <div className="z-10">
                    <h4 className="font-bold text-green-700 text-xl mb-3">{m.title}</h4>
                    <p className="text-gray-600">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Stats with counting animation and parallax */}
        <section ref={statsRef} className="py-20 bg-gradient-to-br from-green-50 to-emerald-100 relative overflow-hidden">
          <motion.div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}
            animate={{ 
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            {[
              { value: 5000, label: "Happy customers", suffix: "+" },
              { value: 120, label: "Tons sold", suffix: "+" },
              { value: 80, label: "Local farmers", suffix: "+" },
              { value: 10, label: "Years in business", suffix: " yrs" }
            ].map((s, i) => (
              <motion.div 
                key={s.label}
                initial={{ opacity: 0, y: 50 }}
                animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="bg-white p-8 rounded-3xl shadow-lg text-center border border-green-200 group hover:bg-green-50 transition-colors duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                <motion.div 
                  className="text-4xl font-extrabold text-green-600 mb-2 group-hover:text-green-700 transition-colors duration-300"
                  initial={{ scale: 0.8 }}
                  animate={isStatsInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                >
                  {isStatsInView ? 
                    <CountUp end={s.value} suffix={s.suffix} duration={2} /> : 
                    `0${s.suffix}`
                  }
                </motion.div>
                <div className="text-sm text-gray-500 font-medium group-hover:text-gray-700 transition-colors duration-300">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team with 3D card flip effect */}
        <section ref={teamRef} className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <motion.h3 
            initial={{ opacity: 0, y: 30 }}
            animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-green-800 mb-4"
          >
            Meet Our Team
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isTeamInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg mb-12"
          >
            Passionate people behind the produce.
          </motion.p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                name: "Abdi Hakiim", 
                role: "Quality Manager", 
                img: abdihakim,
                bio: "With over 8 years in organic farming, Abdi ensures every product meets our high standards.",
                email: "abdi@naturix.com",
                linkedin: "#"
              },
              { 
                name: "Mohamed Hassan Mohamed", 
                role: "Head Farmer", 
                img: moha,
                bio: "Mohamed brings generations of farming knowledge to ensure sustainable practices.",
                email: "mohamed@naturix.com",
                linkedin: "#"
              },
              { 
                name: "Faysal Sidow", 
                role: "Customer Care", 
                img: imageTwo,
                bio: "Faysal leads our customer service team with dedication and a smile.",
                email: "faysal@naturix.com",
                linkedin: "#"
              },
              { 
                name: "Zakariye", 
                role: "Delivery Manager", 
                img: imageone,
                bio: "Zakariye ensures your fresh produce arrives on time and in perfect condition.",
                email: "zakariye@naturix.com",
                linkedin: "#"
              }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="perspective-1000 h-96"
                onClick={() => handleCardClick(index)}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <motion.div
                  className="relative w-full h-full rounded-3xl shadow-lg overflow-hidden cursor-pointer"
                  animate={{ rotateY: activeCard === index ? 180 : 0 }}
                  transition={{ duration: 0.7 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front of card */}
                  <div className="absolute inset-0 bg-white p-6 flex flex-col items-center justify-end pb-8" style={{ backfaceVisibility: "hidden" }}>
                    <motion.div
                      variants={floatingVariants}
                      animate="animate"
                      className="w-32 h-32 rounded-full overflow-hidden border-4 border-green-100 shadow-md mb-6 relative"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                    </motion.div>
                    <h4 className="font-bold text-green-800 text-xl">{member.name}</h4>
                    <p className="text-gray-500">{member.role}</p>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-4 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                    >
                      Learn More
                    </motion.button>
                  </div>
                  
                  {/* Back of card */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-b from-green-700 to-emerald-600 p-6 flex flex-col items-center justify-center text-white text-center"
                    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  >
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/30 shadow-md mb-6 mx-auto">
                      <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                    <h4 className="font-bold text-xl mb-2">{member.name}</h4>
                    <p className="text-green-100 mb-4">{member.role}</p>
                    <p className="text-sm mb-6 px-2">{member.bio}</p>
                    <div className="flex space-x-4">
                      <motion.a 
                        href={`mailto:${member.email}`}
                        whileHover={{ scale: 1.2, y: -5 }}
                        className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
                      >
                        <span className="text-lg">📧</span>
                      </motion.a>
                      <motion.a 
                        href={member.linkedin}
                        whileHover={{ scale: 1.2, y: -5 }}
                        className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
                      >
                        <span className="text-lg">💼</span>
                      </motion.a>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-6 px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCard(null);
                      }}
                    >
                      Back to Profile
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Enhanced CTA with floating elements */}
        <section className="relative py-20 md:py-28 bg-gradient-to-r from-green-700 to-emerald-600 text-white text-center overflow-hidden">
          {/* Animated background elements */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 rounded-full bg-white"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  scale: Math.random() * 0.5 + 0.5,
                  opacity: Math.random() * 0.3 + 0.1
                }}
                animate={{
                  y: [0, -20, 0],
                  x: [0, Math.random() * 20 - 10, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            ))}
          </motion.div>
          
          <div className="relative z-10 max-w-3xl mx-auto px-6">
            <motion.h3 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              Want to partner with us?
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl mb-10"
            >
              Contact our team for wholesale & sourcing.
            </motion.p>
            <motion.button
              onClick={handleContactClick}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 30px rgba(255, 255, 255, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className="inline-block px-10 py-4 rounded-full font-semibold bg-white text-green-700 text-lg shadow-2xl relative overflow-hidden"
            >
              <span className="relative z-10">Contact Us</span>
              <motion.div 
                className="absolute inset-0 bg-gray-100 opacity-0 hover:opacity-100 transition-opacity duration-300"
                initial={false}
              />
            </motion.button>
          </div>
        </section>
      </main>
    </>
  );
}

// CountUp component for animated numbers
const CountUp = ({ end, suffix, duration }) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef();
  const isInView = useInView(ref, { once: true });
  
  React.useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60); // 60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 1000 / 60);
      
      return () => clearInterval(timer);
    }
  }, [end, isInView, duration]);
  
  return <span ref={ref}>{count}{suffix}</span>;
};