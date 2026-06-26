import React from 'react';
import { motion } from 'framer-motion';
// 1. Fixed: Removed Instagram from lucide-react
import { Mail, Phone, MapPin, Send } from 'lucide-react'; 
// 2. Fixed: FaInstagram is imported here
import { FaTelegramPlane, FaInstagram } from 'react-icons/fa'; 

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="text-secondary" />,
      title: "Headquarters",
      details: "Bole brace, Addis Ababa, Ethiopia",
      link: "https://maps.app.goo.gl/dBperMMTzMdmZpcK7?g_st=awb"
    },
    {
      icon: <Phone className="text-secondary" />,
      title: "Call Us",
      details: "+251 976 33 4444",
      link: "tel:+251976334444"
    },
    {
      icon: <FaTelegramPlane className="text-secondary" />,
      title: "Telegram",
      details: "@Migdal_impex",
      link: "https://t.me/Migdal_impex"
    },
    {
      icon: <Mail className="text-secondary" />,
      title: "Email Support",
      details: "info@migdalimpex.com",
      link: "mailto:info@migdalimpex.com"
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-white dark:bg-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Section */}
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-secondary font-black uppercase tracking-widest text-xs mb-3 block"
          >
            Connect With Us
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-[#000033] dark:text-white uppercase tracking-tighter"
          >
            Get In <span className="text-secondary">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-gray-600 dark:text-gray-400 text-lg max-w-2xl leading-relaxed"
          >
            Ready to streamline your global trade operations? Whether you need product sourcing from China or logistics support, Migdal Impex is here to help.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          
          {/* Left Side: Contact Information Cards */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 p-6 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-gray-700 hover:border-secondary transition-all group"
              >
                <div className="p-4 bg-white dark:bg-slate-700 rounded-xl shadow-sm group-hover:bg-secondary group-hover:text-white transition-colors">
                  {React.cloneElement(item.icon, { size: 24 })}
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-[#000033] dark:text-gray-200 font-bold group-hover:text-secondary transition-colors leading-tight">
                    {item.details}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Social Media Shortcuts */}
            <div className="pt-6">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400 mb-4 px-2">Follow our Updates</h4>
              <div className="flex gap-3 px-2">
                <a href="https://instagram.com/Migdal_impex" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-[#000033] text-white hover:bg-secondary transition-all">
                  {/* 3. Fixed: Changed <Instagram /> to <FaInstagram /> */}
                  <FaInstagram size={20} />
                </a>
                <a href="https://t.me/Migdal_impex" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-[#000033] text-white hover:bg-secondary transition-all">
                  <FaTelegramPlane size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Professional Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-[#000033] p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white uppercase mb-8">Send an Inquiry</h3>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-400 uppercase font-bold ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full p-4 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-secondary text-white transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-400 uppercase font-bold ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full p-4 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-secondary text-white transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 uppercase font-bold ml-1">Inquiry Subject</label>
                  <input type="text" placeholder="e.g. Sourcing Sanitary Ware from China" className="w-full p-4 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-secondary text-white transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 uppercase font-bold ml-1">Your Message</label>
                  <textarea rows="5" placeholder="Tell us about your requirements..." className="w-full p-4 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-secondary text-white transition-all"></textarea>
                </div>
                <button className="w-full bg-secondary text-white py-5 rounded-xl font-black uppercase text-xs tracking-[0.2em] flex justify-center items-center gap-3 hover:bg-blue-600 transition-all shadow-lg shadow-secondary/20 mt-4">
                  Send Message <Send size={16} />
                </button>
              </form>
            </div>
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;