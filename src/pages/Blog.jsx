import React, { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import Header1 from "../components/Header1";

// Enhanced blog posts with nature-inspired content
const blogPosts = [
  {
    id: 1,
    title: "The Art of Organic Farming",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1476&q=80",
    description: "Discover how organic farming transforms not just our food, but our entire ecosystem.",
    fullContent: "Organic farming is more than just avoiding pesticides. It's a holistic approach that works in harmony with nature, promoting biodiversity and soil health while producing nutrient-rich foods that are better for our bodies and the planet."
  },
  {
    id: 2,
    title: "Top 10 Organic Superfoods",
    image: "data:image/jpeg;base64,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",
    description: "Explore the most powerful organic foods that can transform your health.",
    fullContent: "From vibrant berries to leafy greens, these superfoods pack a nutritional punch that can boost immunity, increase energy levels, and protect against chronic diseases. Grown without synthetic chemicals, they offer pure nutrition."
  },
  {
    id: 3,
    title: "Sustainable Farming Practices",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxM7xyHs4ntqbJkw0tpJ3ZzOypmPfX1FtqLQ&s",
    description: "Innovative techniques that maintain soil fertility and reduce environmental impact.",
    fullContent: "Sustainable farming goes beyond organic certification. It encompasses water conservation, renewable energy use, carbon sequestration, and creating closed-loop systems that minimize waste and maximize efficiency."
  },
];

// Enhanced Particle Background with nature-inspired colors
const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const animationFrameId = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = window.innerWidth;
    const height = canvas.height = window.innerHeight;

    // Create nature-inspired particles (seeds, leaves, etc.)
    particles.current = Array.from({ length: 80 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 4 + 1,
      speedX: Math.random() * 1.5 - 0.75,
      speedY: Math.random() * 1.5 - 0.75,
      color: `rgba(${Math.floor(Math.random() * 50 + 100)}, ${Math.floor(Math.random() * 150 + 100)}, ${Math.floor(Math.random() * 50 + 80)}, ${Math.random() * 0.3 + 0.2})`,
      shape: Math.floor(Math.random() * 3) // 0: circle, 1: leaf, 2: seed
    }));

    const drawLeaf = (x, y, size, color, angle) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(size * 1.5, -size, size * 2, 0, 0, size * 2);
      ctx.bezierCurveTo(-size * 2, 0, -size * 1.5, -size, 0, 0);
      ctx.closePath();
      
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    };

    const drawSeed = (x, y, size, color) => {
      ctx.beginPath();
      ctx.ellipse(x, y, size, size * 1.3, Math.PI / 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.current.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Add gentle floating effect
        particle.speedX += (Math.random() - 0.5) * 0.05;
        particle.speedY += (Math.random() - 0.5) * 0.05;
        
        // Constrain speed
        particle.speedX = Math.max(-1.5, Math.min(1.5, particle.speedX));
        particle.speedY = Math.max(-1.5, Math.min(1.5, particle.speedY));
        
        // Reset particles that move off screen
        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;
        
        // Draw different shapes based on type
        if (particle.shape === 0) {
          // Circle
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
          ctx.fill();
        } else if (particle.shape === 1) {
          // Leaf
          drawLeaf(particle.x, particle.y, particle.size, particle.color, Math.atan2(particle.speedY, particle.speedX));
        } else {
          // Seed
          drawSeed(particle.x, particle.y, particle.size, particle.color);
        }
      });
      
      // Draw organic connecting lines
      ctx.strokeStyle = 'rgba(80, 180, 80, 0.15)';
      ctx.lineWidth = 0.8;
      
      for (let i = 0; i < particles.current.length; i++) {
        for (let j = i + 1; j < particles.current.length; j++) {
          const dx = particles.current[i].x - particles.current[j].x;
          const dy = particles.current[i].y - particles.current[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 120) {
            const opacity = 1 - (distance / 120);
            ctx.strokeStyle = `rgba(80, 180, 80, ${opacity * 0.15})`;
            ctx.beginPath();
            ctx.moveTo(particles.current[i].x, particles.current[i].y);
            ctx.lineTo(particles.current[j].x, particles.current[j].y);
            ctx.stroke();
          }
        }
      }
      
      animationFrameId.current = requestAnimationFrame(animate);
    };
    
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
};

// Floating Elements Component (leaves, seeds, etc.)
const FloatingElements = () => {
  const elements = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create floating elements
    elements.current = Array.from({ length: 15 }, (_, i) => {
      const element = document.createElement('div');
      const types = ['leaf', 'seed', 'small-leaf'];
      const type = types[Math.floor(Math.random() * types.length)];
      
      element.className = `absolute floating-element ${type}`;
      element.style.left = `${Math.random() * 100}%`;
      element.style.top = `${Math.random() * 100}%`;
      element.style.opacity = Math.random() * 0.5 + 0.3;
      element.style.animationDuration = `${Math.random() * 10 + 15}s`;
      element.style.animationDelay = `${Math.random() * 5}s`;
      
      container.appendChild(element);
      return element;
    });

    return () => {
      elements.current.forEach(el => {
        if (el.parentNode === container) {
          container.removeChild(el);
        }
      });
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-1 overflow-hidden"></div>;
};

// Enhanced Animated Card with 3D flip and parallax effect
const AnimatedCard = ({ post, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateY = (x - centerX) / 25;
    const rotateX = (centerY - y) / 25;
    
    setMousePosition({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      className={`relative h-96 cursor-pointer transform-style-preserve-3d transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      {/* Card Container with 3D effects */}
      <div 
        ref={cardRef}
        className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700"
        style={{ 
          transform: isFlipped 
            ? 'rotateY(180deg)' 
            : `rotateY(0deg) rotateX(${mousePosition.x}deg) rotateY(${mousePosition.y}deg)`,
          transformStyle: 'preserve-3d'
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Front of Card */}
        <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 bg-white">
          <div className="relative h-full">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-1000"
              style={{ 
                backgroundImage: `url(${post.image})`,
                transform: `scale(${1 + Math.abs(mousePosition.x + mousePosition.y) / 50})`
              }}
            ></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-green-500/90 text-white text-sm font-semibold rounded-full backdrop-blur-sm">
                  Organic Living
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                {post.title}
              </h3>
              <p className="text-gray-200 mb-4 drop-shadow-md">{post.description}</p>
              <div className="flex items-center text-green-200">
                <span className="text-sm">Read more</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Back of Card */}
        <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden bg-gradient-to-br from-green-700 to-emerald-800 p-6 flex flex-col justify-center items-center shadow-2xl border-2 border-white/20 transform rotate-y-180">
          <div className="absolute top-4 right-4">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
              }}
              className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            {post.title}
          </h3>
          <p className="text-gray-200 mb-6 text-center">{post.fullContent}</p>
          <button className="px-6 py-3 bg-white text-green-800 font-bold rounded-full hover:bg-green-100 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center">
            Read Full Article
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

// Enhanced Animated List Item with growing vine effect
const AnimatedListItem = ({ children, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <li
      ref={ref}
      className={`py-3 pl-6 border-l-4 border-green-500 transition-all duration-1000 transform overflow-hidden ${
        inView 
          ? 'opacity-100 translate-x-0' 
          : 'opacity-0 -translate-x-10'
      }`}
      style={{ transitionDelay: `${index * 100 + 500}ms` }}
    >
      <div className="flex items-center">
        <div className={`h-2 w-2 rounded-full bg-green-500 mr-3 transition-all duration-1000 ${
          inView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
        }`} style={{ transitionDelay: `${index * 100 + 800}ms` }}></div>
        {children}
      </div>
    </li>
  );
};

// Animated Section Divider
const AnimatedDivider = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div ref={ref} className="my-16 relative h-2 overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-green-400 to-transparent transition-all duration-1000 ${
        inView ? 'w-full opacity-100' : 'w-0 opacity-0'
      }`}></div>
      <div className={`absolute inset-0 flex justify-center items-center transition-all duration-1000 ${
        inView ? 'opacity-100' : 'opacity-0'
      }`} style={{ transitionDelay: '500ms' }}>
        <div className="w-6 h-6 rounded-full bg-green-500 border-4 border-white shadow-lg"></div>
      </div>
    </div>
  );
};

export default function Blog() {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <>
      <Header1/>
      <main className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-16 overflow-hidden relative">
        <ParticleBackground />
        <FloatingElements />
        
        {/* Hero Section with enhanced animations */}
        <section 
          ref={heroRef}
          className="max-w-6xl mx-auto px-6 mb-16 text-center relative z-10"
        >
          <div className={`mb-8 transition-all duration-1000 ${
            heroInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}>
            <div className="inline-block p-3 rounded-2xl bg-green-100/50 backdrop-blur-sm border border-green-200/30 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
              </svg>
            </div>
          </div>
          
          <h1 className={`text-5xl md:text-7xl font-extrabold text-green-900 mb-6 transition-all duration-1000 ${
            heroInView 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-10'
          }`}>
            Concare <span className="text-emerald-600 relative">
              Organic
              <span className="absolute -bottom-2 left-0 w-full h-2 bg-emerald-400/30 rounded-full"></span>
            </span>
          </h1>
          
          <p className={`text-gray-700 text-xl md:text-2xl max-w-2xl mx-auto transition-all duration-1000 ${
            heroInView 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-10'
          }`} style={{ transitionDelay: '200ms' }}>
            Discover the pure essence of nature through organic living and sustainable practices.
          </p>
          
          {/* Animated underline */}
          <div className={`h-1 w-24 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto mt-6 rounded-full transition-all duration-1000 ${
            heroInView ? 'scale-x-100' : 'scale-x-0'
          }`} style={{ transitionDelay: '400ms' }}></div>
        </section>

        <AnimatedDivider />

        {/* Blog Content */}
        <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
          {/* Blog Posts */}
          <div className="lg:col-span-3 space-y-12">
            {blogPosts.map((post, index) => (
              <AnimatedCard key={post.id} post={post} index={index} />
            ))}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            {/* Categories */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/20">
              <h4 className="text-green-800 font-bold text-xl mb-4 relative inline-block after:absolute after:left-0 after:-bottom-2 after:h-1 after:w-10 after:bg-green-500 after:rounded-full">
                Categories
              </h4>
              <ul className="space-y-3 mt-6">
                {['Organic Tips', 'Farming Guides', 'Sustainability', 'Seasonal Planting', 'Soil Health'].map((category, index) => (
                  <AnimatedListItem key={index} index={index}>
                    <span className="text-gray-700 hover:text-green-600 cursor-pointer transition-all duration-300 hover:pl-2 block">
                      {category}
                    </span>
                  </AnimatedListItem>
                ))}
              </ul>
            </div>

            {/* Recent Posts */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/20">
              <h4 className="text-green-800 font-bold text-xl mb-4 relative inline-block after:absolute after:left-0 after:-bottom-2 after:h-1 after:w-10 after:bg-green-500 after:rounded-full">
                Recent Posts
              </h4>
              <ul className="space-y-4 mt-6">
                {blogPosts.map((post, index) => (
                  <AnimatedListItem key={post.id} index={index}>
                    <span className="text-gray-700 hover:text-green-600 cursor-pointer transition-all duration-300 hover:pl-2 block">
                      {post.title}
                    </span>
                  </AnimatedListItem>
                ))}
              </ul>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/10"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/10"></div>
              
              <h4 className="text-white font-bold text-xl mb-4 relative z-10">Subscribe</h4>
              <p className="text-green-100 mb-4 relative z-10">Get the latest organic farming tips directly to your inbox.</p>
              {/* <div className="space-y-3 relative z-10">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full px-4 py-3 rounded-lg bg-white/90 focus:ring-2 focus:ring-white focus:outline-none transition-all placeholder-green-800/60"
                />
                <button className="w-full px-4 py-3 bg-white text-green-700 font-bold rounded-lg hover:bg-green-50 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center">
                  Subscribe Now
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </button>
              </div> */}
            </div>
          </aside>
        </section>

        {/* Enhanced floating action button */}
        <div className="fixed bottom-8 right-8 z-20">
          <button className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 group">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span className="absolute right-full mr-2 px-2 py-1 bg-green-600 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Contact Us
            </span>
          </button>
        </div>
        
      </main>
      
      {/* Add custom styles for floating elements */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        
        .floating-element {
          animation-name: float;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
        
        .leaf, .small-leaf {
          width: 24px;
          height: 24px;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2367a83c'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
        }
        
        .small-leaf {
          width: 16px;
          height: 16px;
          opacity: 0.6;
        }
        
        .seed {
          width: 16px;
          height: 16px;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23865c34'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
        }
        
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        
        .backface-hidden {
          backface-visibility: hidden;
        }
        
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </>
  );
}