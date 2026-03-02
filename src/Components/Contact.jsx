import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, MapPin, Loader2, CheckCircle, Sparkles } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.sendForm(
      'service_zeniwpp', 
      'template_3kd3dfs', 
      formRef.current,
      '8eTEvhWrHD7mzbZpk' 
    )
    .then(() => {
        setLoading(false);
        setSuccess(true);
        formRef.current.reset();
        setTimeout(() => setSuccess(false), 5000);
    }, () => {
        setLoading(false);
        alert("System error. Try again, Boss.");
    });
  };

  return (
    <section id="contact" className="py-32 bg-[#fafafa] px-6 font-sans relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-50/50 via-transparent to-transparent -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles size={14} /> Establish Connection
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            className="text-5xl md:text-6xl font-[900] text-slate-950 mt-3 tracking-tight"
          >
            Let's build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Future</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-16 items-start">
          
          {/* Contact Details (Left Side) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-10"
          >
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">System Info</h3>
              <p className="text-lg text-slate-600 leading-relaxed max-w-md">
                Ready to deploy high-end solutions? Reach out and let's turn your concept into a digital reality.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="group flex items-center gap-6 p-6 rounded-3xl bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300">
                <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Protocol</p>
                  <p className="text-lg font-semibold text-slate-800">kabeerai9090@gmail.com</p>
                </div>
              </div>

              <div className="group flex items-center gap-6 p-6 rounded-3xl bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300">
                <div className="p-4 bg-slate-50 rounded-2xl text-slate-600 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Base Location</p>
                  <p className="text-lg font-semibold text-slate-800">Karachi, Pakistan</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
               <a href="https://www.linkedin.com/in/kabeer-qadir-7a9a072b3/" className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm"><Linkedin size={22} /></a>
               <a href="https://github.com/kabeer-web" className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-slate-950 hover:border-slate-300 transition-all shadow-sm"><Github size={22} /></a>
            </div>
          </motion.div>

          {/* Contact Form (Right Side) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-3"
          >
            <form 
              ref={formRef} 
              onSubmit={sendEmail} 
              className="bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 space-y-8 relative overflow-hidden"
            >
              {/* Animated Accent Line */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-violet-500" />

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 ml-1 tracking-wide">your Name</label>
                  <input name="from_name" type="text" placeholder="Your full name" required className="w-full p-5 rounded-[1.5rem] bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all duration-300 placeholder:text-slate-300" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 ml-1 tracking-wide">your Email</label>
                  <input name="from_email" type="email" placeholder="email@domain.com" required className="w-full p-5 rounded-[1.5rem] bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all duration-300 placeholder:text-slate-300" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 ml-1 tracking-wide">your (Message)</label>
                <textarea name="message" placeholder="Briefly describe your project or inquiry..." rows="5" required className="w-full p-5 rounded-[1.5rem] bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all duration-300 placeholder:text-slate-300 resize-none"></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={loading} 
                className="group w-full p-6 bg-slate-950 text-white rounded-[1.5rem] font-bold flex items-center justify-center gap-3 hover:bg-indigo-600 active:scale-[0.98] transition-all duration-300 disabled:bg-slate-300"
              >
                {loading ? (
                  <Loader2 size={24} className="animate-spin" />
                ) : success ? (
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle size={24} /> message sent
                  </div>
                ) : (
                  <>
                    <span className="tracking-widest uppercase text-sm">Send Message</span>
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;