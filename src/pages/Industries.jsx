import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Factory, Zap, ShoppingCart, HardHat, Hotel } from 'lucide-react';
import { FlaskConical } from 'lucide-react'; 
const industries = [
  { 
    name: "Real Estate & Construction", 
    desc: "Supplying premium building materials and structural components for large-scale infrastructure and residential projects.",
    icon: <Building2 />,
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    name: "Manufacturing & Factories", 
    desc: "Sourcing heavy-duty industrial equipment and raw materials to power production lines and factory operations.",
    icon: <Factory />,
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    name: "Electrical & Energy", 
    desc: "Specialized imports of high-grade electrical materials, wiring solutions, and circuit protection systems.",
    icon: <Zap />,
    img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    name: "Hospitality & Interior", 
    desc: "Providing high-end sanitary ware, faucets, and home improvement products for luxury hotels and commercial spaces.",
    icon: <Hotel />,
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    name: "Hardware & Tools", 
    desc: "Importing professional-grade construction tools and hardware equipment for wholesale and retail distribution.",
    icon: <HardHat />,
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    name: "Retail & Wholesale", 
    desc: "Managing high-volume procurement for retailers looking for quality home improvement and consumer goods from China.",
    icon: <ShoppingCart />,
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800" 
  },
  { 
  name: "Chemical & Petrochemical", 
  desc: "Importing high-purity industrial chemicals, raw materials for plastics, and specialized solvents for manufacturing sectors.",
  icon: <FlaskConical />,
  img: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?auto=format&fit=crop&q=80&w=800" 
},
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Industries = () => (
  <div className="pt-32 pb-24 bg-black min-h-screen">
    <div className="max-w-7xl mx-auto px-4">
      
      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-[#FFD700] font-black uppercase tracking-widest text-xs mb-3 block"
        >
          Global Market Sectors
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none"
        >
          Industries We <span className="text-[#FFD700]">Serve</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-zinc-400 text-lg leading-relaxed"
        >
          Migdal Impex bridges the gap between global manufacturers and diverse industrial sectors. 
          Our expertise in sourcing ensures that your specific industry requirements are met with 
          golden-standard quality and competitive pricing.
        </motion.p>
      </div>
      
      {/* Industries Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {industries.map((ind, i) => (
          <motion.div 
            key={i} 
            variants={itemVariants}
            className="group relative h-[450px] rounded-2xl overflow-hidden shadow-2xl bg-zinc-950 border border-zinc-900 hover:border-[#FFD700]/30 transition-colors"
          >
            {/* Background Image with Zoom effect */}
            <img 
              src={ind.img} 
              alt={ind.name} 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 group-hover:scale-110 transition-all duration-700 ease-in-out grayscale group-hover:grayscale-0" 
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />

            {/* Content Container */}
            <div className="absolute inset-0 p-10 flex flex-col justify-end items-start text-white">
              {/* Icon */}
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 bg-[#FFD700] text-black rounded-xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(255,215,0,0.3)]"
              >
                {React.cloneElement(ind.icon, { size: 24, strokeWidth: 2.5 })}
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl font-black uppercase tracking-tight mb-3 group-hover:text-[#FFD700] transition-colors">
                {ind.name}
              </h3>

              {/* Description (Slides up on hover) */}
              <div className="max-h-0 group-hover:max-h-32 overflow-hidden transition-all duration-500 ease-in-out">
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  {ind.desc}
                </p>
              </div>

              {/* Bottom Line Decor */}
              <div className="w-12 h-1 bg-[#FFD700] group-hover:w-full transition-all duration-500 ease-in-out rounded-full" />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Trust Quote / Footer of Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-24 pt-12 border-t border-zinc-900 text-center"
      >
        <p className="text-zinc-700 font-black uppercase tracking-[0.5em] text-[10px]">
          Reliable Sourcing • Quality Control • <span className="text-[#FFD700]/50">Global Logistics</span>
        </p>
      </motion.div>
    </div>
  </div>
);

export default Industries;