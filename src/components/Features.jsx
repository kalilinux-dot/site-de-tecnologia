import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Cpu, Network, Layers, BarChart } from 'lucide-react';

const features = [
  {
    icon: <Cpu className="w-6 h-6 text-neon-blue" />,
    title: 'Neural Processing',
    description: 'Advanced algorithms that learn and adapt to your workflow patterns automatically.'
  },
  {
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    title: 'Real-time Execution',
    description: 'Lightning fast processing with zero latency, powered by our edge network.'
  },
  {
    icon: <Shield className="w-6 h-6 text-green-400" />,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance built-in from day one.'
  },
  {
    icon: <Network className="w-6 h-6 text-neon-purple" />,
    title: 'Global Graph',
    description: 'Connect disparate data points across your entire organization seamlessly.'
  },
  {
    icon: <Layers className="w-6 h-6 text-pink-400" />,
    title: 'Infinite Scaling',
    description: 'Architecture that grows with you, from 10 to 10 million requests per second.'
  },
  {
    icon: <BarChart className="w-6 h-6 text-cyan-400" />,
    title: 'Predictive Analytics',
    description: 'Forecast trends and anomalies before they impact your bottom line.'
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold mb-6 text-white"
          >
            Powered by next-gen <br />
            <span className="glow-text">infrastructure</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Everything you need to build, scale, and deploy AI models at the speed of thought.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass-card p-8 hover:bg-white/[0.08] transition-colors relative overflow-hidden"
            >
              {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-12 h-12 rounded-lg bg-[#121214] border border-white/10 flex items-center justify-center mb-6 relative z-10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed relative z-10">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
