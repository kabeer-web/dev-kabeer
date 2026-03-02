import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-indigo-600 font-bold tracking-[0.2em] uppercase text-xs"
          >
            Get In Touch
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-950 mt-3"
          >
            Let's Build Something
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-4xl font-extrabold text-slate-950 mb-6 tracking-tight">Ready to collaborate?</h3>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              Whether you have a project in mind, need a cinematic video, or want to integrate AI into your app, I'm just a message away.
            </p>
            
            <div className="space-y-6">
              <a href="mailto:kabeer@email.com" className="group flex items-center gap-5 text-slate-800 hover:text-indigo-600 transition-colors">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 group-hover:border-indigo-100 transition-colors"><Mail size={24} className="text-indigo-500" /></div>
                <span className="text-lg font-medium">kabeer@email.com</span>
              </a>
              <div className="group flex items-center gap-5 text-slate-800">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100"><MapPin size={24} className="text-indigo-500" /></div>
                <span className="text-lg font-medium">Karachi, Pakistan</span>
              </div>
              
              <div className="flex gap-4 pt-6">
                <a href="#" className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-100 hover:text-indigo-600 transition-all hover:scale-105"><Linkedin size={22} /></a>
                <a href="#" className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-100 hover:text-slate-900 transition-all hover:scale-105"><Github size={22} /></a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-12 rounded-[2.5rem] shadow-xl shadow-slate-100 border border-slate-100 space-y-8"
          >
            <div className="grid md:grid-cols-2 gap-6">
                <input type="text" placeholder="Your Name" className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all" />
                <input type="email" placeholder="Your Email" className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all" />
            </div>
            <textarea placeholder="Your Message" rows="5" className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all"></textarea>
            
            <button type="submit" className="flex items-center justify-center gap-3 w-full p-5 bg-slate-950 text-white rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/20 group text-lg">
              Send Message <Send size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;