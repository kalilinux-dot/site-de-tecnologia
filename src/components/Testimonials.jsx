import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Nexus AI completely transformed our data pipeline. What used to take days now happens in milliseconds. It's nothing short of magic.",
    author: "Sarah Jenkins",
    role: "CTO at TechFlow",
    avatar: "https://i.pravatar.cc/150?img=47"
  },
  {
    quote: "The integration was seamless. The API is beautifully designed and the dashboard gives us insights we didn't even know we needed.",
    author: "David Chen",
    role: "Lead Engineer at StartupX",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    quote: "We evaluated several AI platforms, but the performance and developer experience of Nexus is simply unmatched in the industry.",
    author: "Elena Rodriguez",
    role: "VP of Engineering at GlobalNet",
    avatar: "https://i.pravatar.cc/150?img=5"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 relative">
      <div className="absolute top-1/2 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-purple/10 via-dark-900 to-dark-900 -z-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Loved by engineers</h2>
          <p className="text-gray-400 text-lg">Don't just take our word for it.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-[#0f0f11] border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors"
            >
              <div className="flex gap-1 mb-6">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 text-neon-blue" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full ring-2 ring-white/10" />
                <div>
                  <h4 className="text-white font-medium">{t.author}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
