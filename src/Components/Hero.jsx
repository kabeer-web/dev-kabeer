import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Linkedin, Github } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen bg-slate-50 flex items-center justify-center px-6 py-20 overflow-hidden font-sans">
      
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Profile Picture & Socials Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-shrink-0 flex flex-col items-center gap-8"
          >
            <div className="relative">
              <img 
                src="/profile-pic.png" // Ensure this exists in public/
                alt="Kabeer - Creative Technologist" 
                className="w-52 h-52 md:w-64 md:h-64 rounded-full object-cover shadow-[0_20px_50px_rgba(99,102,241,0.2)] border-8 border-white"
              />
              {/* Active Indicator */}
              <div className="absolute bottom-4 right-4 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white" />
            </div>
            
            {/* Socials */}
            <div className="flex gap-5 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <a 
                href="https://www.linkedin.com/in/kabeer-qadir-7a9a072b3/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-400 hover:text-indigo-600 transition-colors"
              >
                <Linkedin size={22} />
              </a>
              <a 
                href="https://github.com/kabeer-web" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-400 hover:text-slate-900 transition-colors"
              >
                <Github size={22} />
              </a>
              <a 
                href="mailto:kabeerai9090@gmail.com" 
                className="text-slate-400 hover:text-rose-600 transition-colors"
              >
                <Mail size={22} />
              </a>
            </div>
          </motion.div>

          {/* Intro, Summary & CTAs Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="flex-grow space-y-8 text-center md:text-left"
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full border border-indigo-200"
            >
              🚀 Ready to build the future
            </motion.span>
            
            <h1 className="text-6xl md:text-7xl font-extrabold text-slate-950 tracking-tighter leading-[1.1]">
              Hi, I’m <span className="text-indigo-600">Kabeer.</span>
              <br /> 
              <span className="text-slate-900">Creative Technologist</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto md:mx-0 font-normal leading-relaxed">
              Based in Karachi. I bridge the gap between imaginative **Augmented Reality (AR)**, intelligent **AI Automation**, and high-performance **MERN Stack** development. Crafting polished, immersive solutions.
            </p>

            {/* Core Competencies Pills */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {["AR Development", "Three.js", "AI Integration", "React.js", "UX/UI Design"].map((skill, index) => (
                <span key={index} className="px-4 py-2 bg-white text-slate-700 text-sm font-medium rounded-xl border border-slate-100 shadow-sm">
                  {skill}
                </span>
              ))}
            </div>

            {/* Portfolio Buttons */}
            <div className="flex flex-wrap gap-5 justify-center md:justify-start pt-6">
              <a href="#projects" className="flex items-center gap-3 px-10 py-4 bg-slate-950 text-white rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 font-semibold group">
                Explore Projects <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="flex items-center gap-3 px-10 py-4 bg-white border border-slate-200 text-slate-800 rounded-2xl hover:border-slate-300 transition-all font-semibold">
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;