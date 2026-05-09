import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '10x', label: 'Faster Inference' },
  { value: '2M+', label: 'Daily Requests' },
  { value: '0ms', label: 'Cold Start' },
];

const Stats = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-[#0a0a0c] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-500 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
