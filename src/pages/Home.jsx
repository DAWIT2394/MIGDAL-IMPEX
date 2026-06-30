import React from 'react';
import { motion } from 'framer-motion';
import {  ShieldCheck, ArrowRight, 
  Truck, Zap, Coffee, Gem, 
  Settings,  Briefcase, Globe // Added for Industrial Chemicals
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  

  return (
    <div className="overflow-hidden bg-black text-white">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center bg-black">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80" 
            alt="Logistics" 
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-black mb-6 uppercase tracking-tighter"
          >
            Prosper Together with <br /> 
            <span className="text-[#FFD700]">Endless Possibilities</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto mb-10 font-light tracking-wide"
          >
            Migdal Impex: A visionary leader in global trade, specialized in industrial chemicals, machinery, and premium agricultural exports.
          </motion.p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/services">
              <button className="bg-[#FFD700] text-black px-10 py-4 rounded-full font-black uppercase text-xs tracking-widest flex items-center gap-2 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                Our Services <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CORE CAPABILITIES */}
      <section className="py-24 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
          {[
            { 
              title: "Import & Export", 
              icon: <Globe className="text-[#FFD700]" />, 
              desc: "Major importers of industrial chemicals and machinery, and premium exporters of specialty coffee and gemstones." 
            },
            { 
              title: "Distribution", 
              icon: <Truck className="text-[#FFD700]" />, 
              desc: "Managing client logistics with in-house facilities, ensuring destination delivery with utmost care and dedication." 
            },
            { 
              title: "Consulting", 
              icon: <Briefcase className="text-[#FFD700]" />, 
              desc: "Professional experts with solid experience helping you navigate every step of the Import/Export business." 
            }
          ].map((item, i) => (
            <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center group">
              <div className="mb-6 inline-block p-5 bg-black border border-zinc-800 rounded-2xl group-hover:border-[#FFD700] transition-colors">
                {React.cloneElement(item.icon, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase text-[#FFD700]">{item.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. IMPORT PORTFOLIO - Updated with Industrial Chemicals */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#FFD700] font-black uppercase text-xs tracking-widest">Premium Imports</span>
              <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6 uppercase tracking-tighter">Industrial & <br />Technical Solutions</h2>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Migdal Impex is a sole distributor of Hansom Kenfingda Pipe products and MEAU corrugated sheets. 
                We also specialize in the high-volume procurement of <span className="text-white font-semibold">industrial chemicals</span>, vehicles, and heavy machinery for global partners.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Industrial Chemicals", // Added here
                  "Cargo Cranes", 
                  "Mixers", 
                  "Machineries", 
                  "Generators", 
                  "Trucks", 
                  "Pickups", 
                  "Elevators"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-bold text-zinc-300">
                    <ShieldCheck size={16} className="text-[#FFD700]" /> {item}
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?auto=format&fit=crop&q=80" className="rounded-2xl grayscale" alt="Chemical Industry" />
              <img src="https://i.pinimg.com/736x/64/c3/dc/64c3dc8fa0fc033025754f274a3fe48e.jpg" className="rounded-2xl mt-8" alt="Logistics Trucks" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPORT SPECIALTY */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-[#FFD700] font-black uppercase text-xs tracking-widest">Global Exports</span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 mb-16 uppercase tracking-tighter">Agricultural & Mineral Wealth</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: "Specialty Coffee", icon: <Coffee />, list: "Organic Arabica, Specialty Beans" },
              { title: "Metal Ores", icon: <Settings />, list: "Iron, Nickel, Copper, Beryllium" },
              { title: "Gemstones", icon: <Gem />, list: "Certified Precious Stones" },
              { title: "Agricultural", icon: <Zap />, list: "Soy Beans, Chickpeas, Sesame" }
            ].map((box, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="p-8 bg-black border border-zinc-800 rounded-3xl hover:border-[#FFD700] transition-all"
              >
                <div className="text-[#FFD700] mb-6 flex justify-center">{React.cloneElement(box.icon, { size: 40 })}</div>
                <h4 className="text-lg font-bold mb-3 uppercase">{box.title}</h4>
                <p className="text-zinc-500 text-xs leading-relaxed uppercase font-bold tracking-tighter">{box.list}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PARTNERS & NEWS SECTION */}
      <section className="py-24 bg-black border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-[#FFD700] font-black uppercase text-xs tracking-widest">Network</span>
              <h2 className="text-4xl font-black mt-2 uppercase">Partners & News</h2>
            </div>
            <Link to="/contact" className="text-[#FFD700] uppercase text-xs font-black tracking-widest hover:underline mb-2">
              Join our network →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-zinc-900/30 rounded-2xl border border-zinc-800">
              <div className="text-[#FFD700] text-xs font-black mb-4">JUNE 2024</div>
              <h4 className="text-xl font-bold mb-4 uppercase">New Export Route to Asia Opened</h4>
              <p className="text-zinc-500 text-sm">Expanding our reach for Specialty Arabica Coffee into East Asian markets.</p>
            </div>
            <div className="p-8 bg-zinc-900/30 rounded-2xl border border-zinc-800">
              <div className="text-[#FFD700] text-xs font-black mb-4">MAY 2024</div>
              <h4 className="text-xl font-bold mb-4 uppercase">Chemical Sourcing Expansion</h4>
              <p className="text-zinc-500 text-sm">Migdal Impex strengthens its industrial chemical supply chain for construction partners.</p>
            </div>
            <div className="p-8 bg-zinc-950 flex items-center justify-center rounded-2xl border border-dashed border-zinc-700">
              <span className="text-zinc-600 font-bold uppercase text-xs">More News Coming Soon</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;