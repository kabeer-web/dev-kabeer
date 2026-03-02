import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, BrainCircuit } from 'lucide-react'; // Changed icon for futuristic feel

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'py-3 bg-white/70 backdrop-blur-lg shadow-sm border-b border-slate-100' : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-slate-950"
        >
          <div className="p-2.5 bg-slate-950 rounded-2xl text-white">
            <BrainCircuit size={22} />
          </div>
          KABEER<span className="text-indigo-600">.</span>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-semibold text-slate-700 hover:text-indigo-600 px-4 py-2 rounded-xl hover:bg-slate-50 transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>
        
        <div className="hidden md:flex">
          <a href="#contact" className="px-6 py-3 bg-slate-950 text-white text-sm font-semibold rounded-2xl hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200">
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 bg-white rounded-xl border border-slate-100 text-slate-700 hover:text-indigo-600 transition-all"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white border-b border-slate-100 py-6 px-6 flex flex-col gap-4 md:hidden shadow-xl"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-semibold text-slate-800 hover:text-indigo-600 p-3 rounded-xl hover:bg-slate-50"
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center py-4 bg-slate-950 text-white rounded-2xl font-bold">
            Get in touch
          </a>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;