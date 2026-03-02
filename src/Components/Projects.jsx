import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Cpu, Box, Zap, Database, BrainCircuit, ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "AR Matrix Ecosystem",
    description: "The ultimate bridge for 3D Digital Assets and Augmented Reality. Built to scale corporate visualization through spatial realities.",
    image: "/s1.png", 
    tags: ["WebXR", "Three.js", "AR.js"],
    icon: <Box size={24} />,
  },
  {
    id: 2,
    title: "AI 2D to 3D Generator",
    description: "Turn ordinary 2D images into high-quality 3D assets instantly using our advanced neural engine and image processing.",
    image: "/s2.png",
    tags: ["AI", "Python", "Machine Learning"],
    icon: <Cpu size={24} />,
  },
  {
    id: 3,
    title: "QR Matrix Code Generator",
    description: "Generate branded, high-contrast QR codes to bridge your physical space with the 3D digital world seamlessly.",
    image: "/s3.png",
    tags: ["React", "API", "Branding"],
    icon: <Layers size={24} />,
  },
  {
    id: 4,
    title: "Neural Matrix Core",
    description: "Centralized asset management system for syncing GLB models with interactive AR experiences and tracking asset status.",
    image: "/s4.png",
    tags: ["Node.js", "Three.js", "Sync"],
    icon: <BrainCircuit size={24} />,
  },
  {
    id: 5,
    title: "AI Financial Accountant",
    description: "An AI-powered financial ledger matrix that automates data entry and expense tracking via natural language processing.",
    image: "/s5.png",
    tags: ["NLP", "AI", "Finance"],
    icon: <Database size={24} />,
  },
  {
    id: 6,
    title: "Quantum Logic Unit",
    description: "A futuristic calculator interface designed for high-speed mathematical computations and cache management.",
    image: "/s6.png",
    tags: ["UI/UX", "React", "Calculator"],
    icon: <Zap size={24} />,
  },
];

const Projects = () => {
  const dashboardLink = "https://ar-admin-pannel.vercel.app/";

  return (
    <section id="projects" className="py-24 bg-slate-50 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-indigo-600 font-bold tracking-[0.2em] uppercase text-xs"
          >
            Project Showcase
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-950 mt-3"
          >
            My Recent Work
          </motion.h2>
          <div className="w-24 h-1.5 bg-indigo-600 mt-6 rounded-full mx-auto md:mx-0" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="group flex flex-col h-full bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.1)] transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content Container */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-5">
                   <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                      {project.icon}
                   </div>
                   <div className="h-[1px] flex-grow bg-slate-100" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-950 mb-3 group-hover:text-indigo-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* THE NEW BUTTON */}
                <a 
                  href={dashboardLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 mb-8 px-6 py-3 bg-slate-950 text-white text-sm font-bold rounded-xl hover:bg-indigo-600 transition-all active:scale-95 w-fit"
                >
                  Explore Matrix <ArrowUpRight size={16} />
                </a>
                
                {/* Tech Stack Footer */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-100">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg tracking-wider group-hover:bg-indigo-50 group-hover:text-indigo-700 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;