import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineClock } from 'react-icons/hi';

const Contact = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="py-20 bg-secondary/30">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tightest mb-4">Get In Touch</h1>
            <p className="text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
              Have a custom project or need a bulk quote? Our team is ready to help you bring your vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-2xl font-display font-bold uppercase tracking-tight mb-8">Send a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Name</label>
                    <input type="text" className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                    <input type="email" className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subject</label>
                  <input type="text" className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" placeholder="Project Inquiry" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Message</label>
                  <textarea rows="6" className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" placeholder="Tell us about your project..."></textarea>
                </div>
                <button type="submit" className="bg-primary text-white px-12 py-4 font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all duration-300">
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-2xl font-display font-bold uppercase tracking-tight mb-8">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="flex items-start space-x-4">
                    <div className="bg-secondary p-3 text-accent text-xl">
                      <HiOutlineMail />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Email Us</h4>
                      <p className="text-sm font-medium">hello@sumukhadigitals.com</p>
                      <p className="text-sm font-medium">support@sumukhadigitals.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-secondary p-3 text-accent text-xl">
                      <HiOutlinePhone />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Call Us</h4>
                      <p className="text-sm font-medium">+91 98765 43210</p>
                      <p className="text-sm font-medium">+91 98765 43211</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-secondary p-3 text-accent text-xl">
                      <HiOutlineLocationMarker />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Our Studio</h4>
                      <p className="text-sm font-medium leading-relaxed">
                        123 Printing Street, Design Hub<br />
                        Bengaluru, Karnataka 560001
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-secondary p-3 text-accent text-xl">
                      <HiOutlineClock />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Working Hours</h4>
                      <p className="text-sm font-medium">Mon - Sat: 9:00 AM - 8:00 PM</p>
                      <p className="text-sm font-medium">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-secondary/50 h-64 flex items-center justify-center border border-dashed border-gray-300">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400 italic">Interactive Map Placeholder</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
