import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Film, Palette, BrainCircuit, Code, Database, Server } from 'lucide-react';

const skills = [
  { name: "Graphic Designer", icon: <Palette className="text-rose-500" size={26} />, desc: "Visual branding, UI/UX, Assets" },
  { name: "Photographer", icon: <Camera className="text-amber-500" size={26} />, desc: "Portrait, Landscape, Editing" },
  { name: "Cinematographer", icon: <Film className="text-sky-500" size={26} />, desc: "Video Production, VFX, Editing" },
  { name: "AI Specialist", icon: <BrainCircuit className="text-emerald-500" size={26} />, desc: "Neural Networks, Data Analysis" },
  { name: "MERN Stack Developer", icon: <Code className="text-indigo-500" size={26} />, desc: "MongoDB, Express, React, Node.js" },
  { name: "Content Creator", icon: <Server className="text-violet-500" size={26} />, desc: "Technical Writing, Media Strategy" },
];

const techStack = [
  { name: "React / Vite", level: 95 },
  { name: "Node.js / Express", level: 90 },
  { name: "MongoDB", level: 85 },
  { name: "Python (AI)", level: 80 },
];

const AboutMe = () => {
  return (
    <section id="about" className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-indigo-600 font-bold tracking-[0.2em] uppercase text-xs"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-950 mt-3"
          >
            Creative & Technical Domains
          </motion.h2>
          <div className="w-24 h-1.5 bg-indigo-600 mt-6 rounded-full mx-auto md:mx-0" />
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          
          {/* Skills Grid */}
          <div className="md:col-span-2 grid grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                whileHover={{ y: -5, borderColor: '#e0e7ff' }}
                className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 flex flex-col gap-5 hover:shadow-lg hover:shadow-indigo-50/50 transition-all duration-300 group"
              >
                <div className="bg-white p-4 rounded-2xl w-fit shadow-inner border border-slate-100">{skill.icon}</div>
                <h3 className="text-2xl font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">{skill.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{skill.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack Progress */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-slate-950 p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-950/20"
          >
            <h3 className="text-3xl font-bold mb-10 tracking-tight">Core Technologies</h3>
            <div className="space-y-10">
              {techStack.map((tech, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-3 text-sm font-semibold">
                    <span>{tech.name}</span>
                    <span className="text-indigo-300">{tech.level}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tech.level}%` }}
                      transition={{ duration: 1.5, delay: index * 0.2, ease: "easeInOut" }}
                      className="bg-indigo-500 h-3 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-slate-400 text-sm mt-12 leading-relaxed p-4 bg-slate-900 rounded-2xl border border-slate-800">
              *Proficiency based on real-world project application and development speed.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;