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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Services = () => (
  <div className="pt-32 pb-20 bg-white dark:bg-dark min-h-screen">
    <div className="max-w-7xl mx-auto px-4">
      {/* Header Section */}
      <div className="text-center mb-20">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-secondary font-black uppercase tracking-[0.3em] text-xs"
        >
          Expert Solutions
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold text-[#000033] dark:text-white mt-4 mb-6 uppercase tracking-tighter"
        >
          Our <span className="text-secondary">Core Services</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed"
        >
          Migdal Impex provides comprehensive procurement and logistics solutions. 
          We bridge the gap between international manufacturers and local importers 
          with a focus on reliability, quality, and cost-efficiency.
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
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            key={i} 
            className="group p-8 bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-gray-700 rounded-3xl hover:bg-[#000033] dark:hover:bg-[#000033] hover:shadow-2xl transition-all duration-300"
          >
            <div className="w-16 h-16 bg-white dark:bg-slate-800 text-[#000033] dark:text-secondary rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
              {React.cloneElement(s.icon, { size: 32, strokeWidth: 1.5 })}
            </div>
            <h3 className="text-xl font-bold text-[#000033] dark:text-white mb-4 group-hover:text-white uppercase tracking-tight">
              {s.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm group-hover:text-gray-300">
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
        className="mt-20 p-12 bg-gradient-to-br from-[#000033] to-[#000055] rounded-[2rem] text-center text-white shadow-2xl relative overflow-hidden"
      >
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4 uppercase">Ready to start your next import project?</h2>
          <p className="text-blue-200 mb-8 max-w-xl mx-auto">Contact our procurement experts today and let Migdal Impex handle the complexities of global trade for you.</p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-secondary text-white px-10 py-4 rounded-full font-bold uppercase text-xs tracking-widest flex items-center gap-2 mx-auto transition-all shadow-lg hover:shadow-secondary/50"
          >
            Get a Free Quote <ArrowRight size={16} />
          </motion.button>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      </motion.div>
    </div>
  </div>
);

export default Services;