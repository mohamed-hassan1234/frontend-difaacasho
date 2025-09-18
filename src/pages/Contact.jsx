import React, { useState, useEffect, useRef } from "react";
import Header1 from "../components/Header1";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    setIsVisible(true);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Create particles
    for (let i = 0; i < 80; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: Math.random() * 3 - 1.5,
        speedY: Math.random() * 3 - 1.5,
        color: `rgba(34, 197, 94, ${Math.random() * 0.5 + 0.2})`
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
        
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        if (particle.x > canvas.width) particle.x = 0;
        else if (particle.x < 0) particle.x = canvas.width;
        
        if (particle.y > canvas.height) particle.y = 0;
        else if (particle.y < 0) particle.y = canvas.height;
      });
      
      requestAnimationFrame(animate);
    };
    
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const contactInfo = [
    {
      title: "Location",
      text: "Muqdashisho",
      icon: "📍",
      animation: "animate-bounce",
      link: "https://www.google.com/maps?q=Muqdashisho",
      actionText: "View on Map"
    },
    {
      title: "Phone",
      text: "+252 612 560 774",
      icon: "📞",
      animation: "animate-pulse",
      link: "https://wa.me/252612560774",
      actionText: "Chat on WhatsApp"
    },
    {
      title: "Email",
      text: "moha@gmail.com",
      icon: "📧",
      animation: "animate-ping",
      link: "mailto:moha@gmail.com",
      actionText: "Send Email"
    }
  ];

  const handleInteraction = (type) => {
    console.log(`User interacted with: ${type}`);
  };

  return (
    <>
      <Header1/>
      <div className="relative min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 overflow-hidden">
        {/* Animated background canvas */}
        <canvas 
          ref={canvasRef} 
          className="absolute top-0 left-0 w-full h-full opacity-30"
        />
        
        {/* Floating elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-teal-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-bounce delay-1000"></div>
        
        <main className="relative min-h-screen py-16 flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6 w-full">
            {/* Animated title */}
            <h2 className={`text-5xl md:text-7xl font-bold text-center mb-16 text-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <span className="block mb-2">Get In Touch</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-green-500 text-6xl md:text-8xl">
                Let's Connect
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className={`bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl hover:shadow-green-500/20 transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                  onMouseEnter={() => handleInteraction(info.title)}
                >
                  <div className="text-center">
                    <div className={`text-4xl mb-4 ${info.animation}`}>
                      {info.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{info.title}</h3>
                    <p className="text-green-200 text-lg">{info.text}</p>
                  </div>
                  
                  {/* Interactive element */}
                  <div className="mt-6 flex justify-center">
                    <a 
                      href={info.link}
                      target={info.title !== 'Email' ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-green-500/30 transform hover:scale-110 transition-all duration-300 flex items-center group"
                    >
                      {info.actionText}
                      <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Additional contact form */}
            {/* <div className={`mt-20 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
              <h3 className="text-3xl font-bold text-white text-center mb-8">Send a Message</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-green-200 font-medium">Your Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-green-200 font-medium">Your Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
                    placeholder="Enter your email"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-green-200 font-medium">Message</label>
                  <textarea 
                    rows="4"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
                    placeholder="Type your message here..."
                  ></textarea>
                </div>
                <div className="md:col-span-2 flex justify-center mt-4">
                  <button 
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-green-500/30 transform hover:scale-105 transition-all duration-300 flex items-center group"
                  >
                    Send Message
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </form>
            </div> */}
            
            {/* Decorative animated elements */}
            <div className="mt-20 flex justify-center space-x-4">
              {[0, 1, 2].map(i => (
                <div 
                  key={i}
                  className="w-3 h-3 bg-green-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.3}s` }}
                ></div>
              ))}
            </div>
            
            {/* Signature animation */}
            <div className="mt-16 text-center">
              <p className="text-white/70 text-lg animate-pulse">
                Ready to collaborate and create something amazing
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}