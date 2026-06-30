import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react'; 
import { FaTelegramPlane, FaInstagram } from 'react-icons/fa'; 

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin />,
      title: "Headquarters",
      details: "Bole brace, Addis Ababa, Ethiopia",
      link: "https://maps.app.goo.gl/dBperMMTzMdmZpcK7?g_st=awb"
    },
    {
      icon: <Phone />,
      title: "Call Us",
      details: "+251 976 33 4444",
      link: "tel:+251976334444"
    },
    {
      icon: <FaTelegramPlane />,
      title: "Telegram",
      details: "@Migdal_impex",
      link: "https://t.me/Migdal_impex"
    },
    {
      icon: <Mail />,
      title: "Email Support",
      details: "info@migdalimpex.com",
      link: "mailto:info@migdalimpex.com"
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Section */}
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[#FFD700] font-black uppercase tracking-[0.3em] text-xs mb-3 block"
          >
            Connect With Us
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter"
          >
            Get In <span className="text-[#FFD700]">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-zinc-400 text-lg max-w-2xl leading-relaxed font-light"
          >
            Ready to streamline your global trade operations? Whether you need product sourcing from China or logistics support, Migdal Impex provides golden-standard solutions.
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
                className="flex items-center gap-6 p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-[#FFD700]/50 transition-all group"
              >
                <div className="p-4 bg-black rounded-xl text-[#FFD700] border border-zinc-800 group-hover:border-[#FFD700] transition-colors shadow-[0_0_15px_rgba(255,215,0,0.1)]">
                  {React.cloneElement(item.icon, { size: 24 })}
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-white font-bold group-hover:text-[#FFD700] transition-colors leading-tight">
                    {item.details}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Social Media Shortcuts */}
            <div className="pt-6 px-2">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-600 mb-6">Follow our Updates</h4>
              <div className="flex gap-4">
                <a href="https://instagram.com/Migdal_impex" target="_blank" rel="noreferrer" className="w-14 h-14 flex items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all shadow-lg">
                  <FaInstagram size={24} />
                </a>
                <a href="https://t.me/Migdal_impex" target="_blank" rel="noreferrer" className="w-14 h-14 flex items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all shadow-lg">
                  <FaTelegramPlane size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Professional Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-zinc-950 p-8 md:p-12 rounded-[2.5rem] border border-zinc-900 shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-black text-white uppercase mb-8 tracking-tight">Send an Inquiry</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 uppercase font-black tracking-widest ml-1">Full Name</label>
                    <input type="text" placeholder="Your Name" className="w-full p-4 rounded-xl bg-black border border-zinc-800 outline-none focus:border-[#FFD700] text-white transition-all placeholder:text-zinc-700" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 uppercase font-black tracking-widest ml-1">Email Address</label>
                    <input type="email" placeholder="email@example.com" className="w-full p-4 rounded-xl bg-black border border-zinc-800 outline-none focus:border-[#FFD700] text-white transition-all placeholder:text-zinc-700" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase font-black tracking-widest ml-1">Subject</label>
                  <input type="text" placeholder="Product Sourcing Inquiry" className="w-full p-4 rounded-xl bg-black border border-zinc-800 outline-none focus:border-[#FFD700] text-white transition-all placeholder:text-zinc-700" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase font-black tracking-widest ml-1">Message</label>
                  <textarea rows="4" placeholder="How can we help your business?" className="w-full p-4 rounded-xl bg-black border border-zinc-800 outline-none focus:border-[#FFD700] text-white transition-all placeholder:text-zinc-700"></textarea>
                </div>
                <button className="w-full bg-[#FFD700] text-black py-5 rounded-xl font-black uppercase text-xs tracking-[0.3em] flex justify-center items-center gap-3 hover:bg-white transition-all shadow-[0_0_20px_rgba(255,215,0,0.2)] mt-4">
                  Send Message <Send size={16} />
                </button>
              </form>
            </div>
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-[#FFD700]/5 rounded-full blur-3xl"></div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;