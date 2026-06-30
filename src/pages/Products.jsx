import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';

const productsData = [
  { 
    id: 1, 
    name: 'Premium Building Materials', 
    category: 'Construction', 
    image: 'https://images.unsplash.com/photo-1623489254637-a2dd8375243d?q=80&w=687&auto=format&fit=crop',
    specs: {
      items: "Steel bars, Cement, Gypsum boards",
      grade: "Industrial Grade A",
      certification: "ISO 9001 / ASTM Standard",
      origin: "Global Manufacturers",
      moq: "Full Container Load (FCL)"
    }
  },
  { 
    id: 2, 
    name: 'Modern Sanitary Ware', 
    category: 'Sanitary', 
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600',
    specs: {
      range: "Toilets, Wash Basins, Faucets",
      material: "Vitreous China / Premium Brass",
      finish: "Chrome / Matte / Ceramic",
      features: "Water-saving technology",
      warranty: "5-10 Years"
    }
  },
  { 
    id: 3, 
    name: 'Hardware & Construction Tools', 
    category: 'Tools', 
    image: 'https://images.unsplash.com/photo-1546827209-a218e99fdbe9?q=80&w=1165&auto=format&fit=crop',
    specs: {
      type: "Power tools, Hand tools, Fasteners",
      durability: "Heavy-duty / Professional Use",
      material: "Chrome Vanadium Steel",
      packaging: "Customized Retail / Bulk",
      safety: "CE Certified"
    }
  },
  { 
    id: 4, 
    name: 'Electrical Materials', 
    category: 'Electrical', 
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=600',
    specs: {
      range: "Wiring, Circuit Breakers, Lighting",
      voltage: "High & Low Voltage Solutions",
      compliance: "IEC Standard",
      protection: "IP65 Rated where applicable",
      origin: "Trusted Global Brands"
    }
  },
  { 
    id: 5, 
    name: 'Home Improvement Products', 
    category: 'Home', 
    image: 'https://plus.unsplash.com/premium_photo-1661944622398-ed871fcc1fce?q=80&w=1159&auto=format&fit=crop',
    specs: {
      items: "Flooring, Tiles, Decor, Cabinets",
      style: "Contemporary / Traditional",
      quality: "Export Quality Premium",
      customization: "Available on request",
      leadTime: "30-45 Days"
    }
  },
  { 
    id: 6, 
    name: 'Custom Industrial Equipment', 
    category: 'Industrial', 
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600',
    specs: {
      service: "Sourcing as per Client RFP",
      capacity: "Industrial Scale",
      installation: "Technical support available",
      maintenance: "Spare parts sourcing included",
      shipping: "Specialized Cargo Handling"
    }
  }
];

const Products = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = ['All', 'Construction', 'Sanitary', 'Tools', 'Electrical', 'Home', 'Industrial'];

  const filteredProducts = filter === 'All' 
    ? productsData 
    : productsData.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter"
          >
            Products We <span className="text-[#FFD700]">Import</span>
          </motion.h1>
          <p className="text-zinc-400 max-w-2xl text-lg font-light tracking-wide">
            Migdal Impex specializes in sourcing high-quality materials and equipment from global markets with golden-standard reliability.
          </p>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full transition-all font-bold uppercase text-[10px] tracking-[0.2em] border ${
                filter === cat 
                ? 'bg-[#FFD700] text-black border-[#FFD700] shadow-[0_0_15px_rgba(255,215,0,0.3)]' 
                : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-[#FFD700] hover:text-[#FFD700]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map(product => (
            <motion.div 
              layout
              key={product.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-[#FFD700]/50 transition-all duration-500"
            >
              <div className="h-72 overflow-hidden">
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                />
              </div>
              <div className="p-8">
                <span className="text-[#FFD700] text-xs font-black uppercase tracking-widest">{product.category}</span>
                <h3 className="text-white text-2xl font-bold mt-2 mb-6 uppercase tracking-tight">{product.name}</h3>
                <button 
                  onClick={() => setSelectedProduct(product)}
                  className="w-full bg-transparent border border-[#FFD700] text-[#FFD700] py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#FFD700] hover:text-black transition-all"
                >
                  View Specifications
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal / Specifications Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-zinc-950 border border-zinc-800 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 p-2 bg-black border border-zinc-800 rounded-full text-zinc-500 hover:text-[#FFD700] transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="h-80 md:h-[500px]">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-10 flex flex-col justify-center">
                  <span className="text-[#FFD700] font-black text-xs uppercase tracking-widest">{selectedProduct.category}</span>
                  <h2 className="text-3xl font-bold text-white mt-2 mb-8 uppercase tracking-tighter">{selectedProduct.name}</h2>
                  
                  <div className="space-y-6">
                    {Object.entries(selectedProduct.specs).map(([key, value]) => (
                      <div key={key} className="flex items-start gap-4 border-b border-zinc-900 pb-3">
                        <div className="mt-1 text-[#FFD700]"><CheckCircle size={18} /></div>
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">{key}</p>
                          <p className="text-zinc-200 font-semibold">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10">
                    <a 
                        href="https://t.me/Migdal_impex" 
                        target="_blank" 
                        rel="noreferrer"
                        className="block w-full bg-[#FFD700] text-black py-4 rounded-xl font-black uppercase text-xs tracking-widest text-center hover:bg-white transition-all shadow-lg shadow-[#FFD700]/10"
                    >
                      Inquire via Telegram
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;