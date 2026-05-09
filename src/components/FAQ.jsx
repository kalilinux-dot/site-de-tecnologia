import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How does the pricing work for enterprise?",
    answer: "Our enterprise pricing is custom-tailored to your specific volume and compute needs. We offer volume discounts, dedicated support, and custom SLAs. Contact our sales team for a quote."
  },
  {
    question: "Can I host Nexus AI on my own infrastructure?",
    answer: "Yes, we offer on-premise deployments for enterprise customers who need absolute data sovereignty. Our deployment team will work with you to ensure a smooth setup."
  },
  {
    question: "What kind of support do you provide?",
    answer: "All plans include community support and extensive documentation. Pro plans include priority email support, and Enterprise plans include 24/7 phone support and a dedicated technical account manager."
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes, you can get started for free with our developer tier, which includes 100,000 API calls per month and access to all standard models. No credit card required."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-400 text-lg">Everything you need to know about the product and billing.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-white/10 pb-4">
              <button
                className="w-full flex items-center justify-between py-4 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-medium text-gray-200">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-400 pb-4 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
