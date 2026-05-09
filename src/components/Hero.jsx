import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center text-center px-6 min-h-[90vh]">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-neon-purple/20 blur-[120px] rounded-full pointer-events-none -z-10 animate-blob"></div>
      <div className="absolute top-40 left-1/4 w-72 h-72 bg-neon-blue/20 blur-[100px] rounded-full pointer-events-none -z-10 animate-blob" style={{ animationDelay: '2s' }}></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utb3BhY2l0eT0iMC4wNSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNNjAgMEwwIDBaTTAgNjBMMCAwWk02MCA2MEwwIDYwWiIgLz48L2c+PC9zdmc+')] [mask-image:linear-gradient(to_bottom,white,transparent)] -z-20"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        <a href="#update" className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium text-gray-300 mb-8 hover:bg-white/10 transition-colors">
          <span className="flex h-2 w-2 rounded-full bg-neon-blue glow-pulse"></span>
          Nexus AI 2.0 is now available
          <ChevronRight className="w-3 h-3" />
        </a>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6 text-white">
          Build the future with <br className="hidden md:block" />
          <span className="glow-text inline-block">intelligent data</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 font-light">
          Empower your team with next-generation AI tools that transform complex workflows into seamless, automated experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button className="group relative px-8 py-4 bg-white text-dark-900 rounded-full font-semibold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95">
            <span className="relative z-10 flex items-center gap-2">
              Start Building Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <button className="px-8 py-4 rounded-full font-semibold text-lg text-white glass hover:bg-white/10 transition-colors border border-white/10">
            Book a Demo
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
