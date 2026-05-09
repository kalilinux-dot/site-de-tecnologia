import React from 'react';
import { motion } from 'framer-motion';

const DashboardMockup = () => {
  return (
    <section className="relative px-6 pb-32 flex justify-center -mt-10 z-10">
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full max-w-5xl rounded-2xl p-2 bg-gradient-to-b from-white/10 to-white/0 backdrop-blur-sm relative"
      >
        {/* Glow underneath */}
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue/30 via-neon-purple/30 to-neon-blue/30 rounded-3xl blur-xl opacity-50 -z-10"></div>
        
        {/* The Dashboard Window */}
        <div className="bg-[#0a0a0c] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[400px] md:h-[600px] w-full">
          {/* Mac style header */}
          <div className="h-12 bg-[#121214] border-b border-white/5 flex items-center px-4 gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="mx-auto bg-[#1a1a1c] rounded-md h-6 w-64 border border-white/5 flex items-center px-3">
              <div className="text-[10px] text-gray-500 font-mono flex items-center gap-2">
                <span className="text-neon-blue">nexus</span> / dashboard
              </div>
            </div>
          </div>
          
          {/* Dashboard Content Mock */}
          <div className="flex-1 p-6 grid grid-cols-12 gap-6">
            {/* Sidebar mock */}
            <div className="hidden md:flex col-span-3 flex-col gap-4">
              <div className="h-8 bg-white/5 rounded-md w-full"></div>
              <div className="h-4 bg-white/5 rounded-md w-3/4"></div>
              <div className="h-4 bg-white/5 rounded-md w-5/6"></div>
              <div className="h-4 bg-white/5 rounded-md w-2/3"></div>
              <div className="h-4 bg-white/5 rounded-md w-4/5 mt-8"></div>
              <div className="h-4 bg-white/5 rounded-md w-3/4"></div>
            </div>
            
            {/* Main Content */}
            <div className="col-span-12 md:col-span-9 flex flex-col gap-6">
              <div className="flex justify-between items-end">
                <div>
                  <div className="h-6 w-32 bg-white/10 rounded-md mb-2"></div>
                  <div className="h-4 w-48 bg-white/5 rounded-md"></div>
                </div>
                <div className="h-8 w-24 bg-neon-blue/20 rounded-md border border-neon-blue/30"></div>
              </div>
              
              {/* Chart mock */}
              <div className="h-64 bg-gradient-to-b from-white/5 to-transparent border border-white/5 rounded-xl flex items-end p-4 gap-2 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-50"></div>
                
                {/* Bars */}
                {[40, 60, 45, 80, 55, 90, 75, 100, 85, 65, 50, 70].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 + 0.5, duration: 0.8, type: "spring" }}
                    className="flex-1 bg-gradient-to-t from-neon-blue/10 to-neon-blue/50 rounded-t-sm border-t border-neon-blue/80 relative group"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-dark-900 text-xs px-2 py-1 rounded border border-white/10 text-white z-10">
                      {h}k
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Bottom Cards */}
              <div className="grid grid-cols-3 gap-4 h-full">
                <div className="bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col justify-between">
                  <div className="w-8 h-8 rounded-full bg-neon-purple/20"></div>
                  <div className="h-2 w-16 bg-white/10 rounded-md mt-4"></div>
                  <div className="h-6 w-24 bg-white/20 rounded-md mt-2"></div>
                </div>
                <div className="bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col justify-between">
                  <div className="w-8 h-8 rounded-full bg-neon-blue/20"></div>
                  <div className="h-2 w-16 bg-white/10 rounded-md mt-4"></div>
                  <div className="h-6 w-24 bg-white/20 rounded-md mt-2"></div>
                </div>
                <div className="bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col justify-between hidden sm:flex">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20"></div>
                  <div className="h-2 w-16 bg-white/10 rounded-md mt-4"></div>
                  <div className="h-6 w-24 bg-white/20 rounded-md mt-2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default DashboardMockup;
