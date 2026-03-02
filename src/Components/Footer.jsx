import React from 'react';
import { BrainCircuit, Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href="#" className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-slate-950">
              <div className="p-2 bg-slate-950 rounded-xl text-white">
                <BrainCircuit size={20} />
              </div>
              KABEER<span className="text-indigo-600">.</span>
            </a>
            <p className="text-slate-500 text-sm">Building immersive digital experiences.</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a 
              href="https://www.linkedin.com/in/kabeer-qadir-7a9a072b3/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 bg-slate-50 rounded-xl text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="https://github.com/kabeer-web" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 bg-slate-50 rounded-xl text-slate-500 hover:bg-slate-900 hover:text-white transition-colors"
            >
              <Github size={18} />
            </a>
            <a 
              href="mailto:kabeerai9090@gmail.com" 
              className="p-3 bg-slate-50 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Kabeer. All rights reserved.</p>
            <p className="mt-1">Designed with 💜 for the digital future.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;