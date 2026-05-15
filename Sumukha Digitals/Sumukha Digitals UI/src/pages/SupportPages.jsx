import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const SupportPages = () => {
  const location = useLocation();
  const path = location.pathname;

  const contentMap = {
    '/faq': {
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about our services and process.",
      sections: [
        { q: "What is your turnaround time?", a: "Standard turnaround time is 3-5 business days depending on the project complexity and volume." },
        { q: "Do you offer design services?", a: "Yes, our team of expert designers can help you create professional designs for all your printing needs." },
        { q: "What file formats do you accept?", a: "We prefer high-resolution PDF files, but we also accept AI, PSD, and high-quality JPEG/PNG files." }
      ]
    },
    '/shipping': {
      title: "Shipping Policy",
      subtitle: "How we deliver excellence to your doorstep.",
      content: "We offer pan-India shipping for all our products. Standard shipping takes 3-7 business days after production. Express shipping options are available at checkout. All orders are carefully packed to ensure they reach you in perfect condition."
    },
    '/terms': {
      title: "Terms of Service",
      subtitle: "The legal foundation of our partnership.",
      content: "By using our services, you agree to comply with our terms and conditions. We guarantee the quality of our prints and provide reprints for any manufacturing defects. Payment must be made in full before production starts for all custom orders."
    },
    '/privacy': {
      title: "Privacy Policy",
      subtitle: "Your data is safe with us.",
      content: "We value your privacy. Your personal information and designs are used solely for processing your orders. We do not sell or share your data with third parties for marketing purposes."
    }
  };

  const pageContent = contentMap[path] || contentMap['/faq'];

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="py-20 bg-secondary/30">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tightest mb-4">{pageContent.title}</h1>
            <p className="text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
              {pageContent.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-custom max-w-4xl mx-auto">
          {pageContent.sections ? (
            <div className="space-y-12">
              {pageContent.sections.map((item, i) => (
                <div key={i} className="border-b border-secondary pb-8">
                  <h3 className="text-lg font-bold mb-4 uppercase tracking-tight text-primary">{item.q}</h3>
                  <p className="text-gray-500 font-light leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="prose prose-sm max-w-none text-gray-500 font-light leading-loose">
              {pageContent.content}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SupportPages;
