import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  ShieldCheck, 
  Handshake, 
  ClipboardList, 
  Box, 
  Truck, 
  FileText, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { 
    title: "Product Sourcing from China", 
    desc: "Direct access to the world's largest manufacturing hub. We find the exact products you need at factory-direct prices.", 
    icon: <Search /> 
  },
  { 
    title: "Supplier ID & Verification", 
    desc: "Rigorous vetting of manufacturers to ensure they are legitimate, licensed, and capable of meeting your standards.", 
    icon: <ShieldCheck /> 
  },
  { 
    title: "Price Negotiation", 
    desc: "Leveraging our local expertise to secure the most competitive pricing and favorable payment terms for your orders.", 
    icon: <Handshake /> 
  },
  { 
    title: "Quality Control & Inspection", 
    desc: "On-site factory inspections and pre-shipment quality checks to ensure goods meet your specifications before they leave.", 
    icon: <ClipboardList /> 
  },
  { 
    title: "Order Management", 
    desc: "Complete oversight of the production timeline, ensuring deadlines are met and communication remains seamless.", 
    icon: <Box /> 
  },
  { 
    title: "Multi-Modal Shipping", 
    desc: "Coordination of sea, air, and rail freight. We optimize logistics for speed and cost-efficiency based on your cargo.", 
    icon: <Truck /> 
  },
  { 
    title: "Documentation & Customs", 
    desc: "Handling all export documentation, certificates of origin, and customs support to ensure smooth cross-border transit.", 
    icon: <FileText /> 
  },
  { 
    title: "End-to-End Procurement", 
    desc: "A total 'hands-off' solution for importers. From the initial idea to the product arriving at your warehouse door.", 
    icon: <Layers /> 
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Services = () => (
  <div className="pt-32 pb-24 bg-black min-h-screen">
    <div className="max-w-7xl mx-auto px-4">
      
      {/* Header Section */}
      <div className="text-center mb-20">
        <motion.span 
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          className="text-[#FFD700] font-black uppercase text-xs block mb-4"
        >
          Expert Solutions
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter"
        >
          Our <span className="text-[#FFD700]">Core Services</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 max-w-3xl mx-auto mt-6 text-lg font-light leading-relaxed"
        >
          Migdal Impex provides comprehensive procurement and logistics solutions. 
          We bridge the gap between international manufacturers and local importers 
          with golden-standard reliability and efficiency.
        </motion.p>
      </div>
      
      {/* Services Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {services.map((s, i) => (
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -10 }}
            key={i} 
            className="group p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl hover:border-[#FFD700]/40 transition-all duration-300 relative overflow-hidden"
          >
            {/* Subtle background glow on hover */}
            <div className="absolute inset-0 bg-[#FFD700]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

            <div className="w-14 h-14 bg-black border border-zinc-800 text-[#FFD700] rounded-xl flex items-center justify-center mb-8 group-hover:border-[#FFD700] group-hover:shadow-[0_0_15px_rgba(255,215,0,0.2)] transition-all duration-300">
              {React.cloneElement(s.icon, { size: 28, strokeWidth: 2 })}
            </div>
            
            <h3 className="text-xl font-black text-white mb-4 group-hover:text-[#FFD700] uppercase tracking-tight transition-colors">
              {s.title}
            </h3>
            <p className="text-zinc-500 leading-relaxed text-sm group-hover:text-zinc-300 transition-colors">
              {s.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-24 p-10 md:p-16 bg-zinc-950 border border-zinc-900 rounded-[3rem] text-center text-white shadow-2xl relative overflow-hidden"
      >
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tighter">
            Ready to start your <br /> next <span className="text-[#FFD700]">import project?</span>
          </h2>
          <p className="text-zinc-400 mb-10 max-w-xl mx-auto font-light tracking-wide">
            Connect with our procurement experts today and experience the gold standard of global trade logistics.
          </p>
          <Link to="/contact">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#FFD700] text-black px-12 py-5 rounded-full font-black uppercase text-xs tracking-[0.2em] flex items-center gap-3 mx-auto transition-all shadow-[0_0_20px_rgba(255,215,0,0.2)]"
            >
              Get a Free Quote <ArrowRight size={18} />
            </motion.button>
          </Link>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-[#FFD700]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-white/5 rounded-full blur-3xl"></div>
      </motion.div>
    </div>
  </div>
);

export default Services;