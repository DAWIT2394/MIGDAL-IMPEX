import React from 'react';
import { motion } from 'framer-motion';
import { Ship, Globe2, BarChart3, ShieldCheck, ArrowRight } from 'lucide-react';

const Home = () => {
  const stats = [
    { label: 'Countries Served', value: '50+' },
    { label: 'Annual Tonnage', value: '2M+' },
    { label: 'Global Partners', value: '120+' },
    { label: 'Years Experience', value: '25' },
  ];

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardHover = {
    hover: { 
      y: -10, 
      boxShadow: "0px 20px 30px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.3 } 
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-dark">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80" 
            alt="Cargo Ship" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-white mb-6 uppercase tracking-tight"
          >
            Empowering Global <br /> <span className="text-secondary">Commerce Excellence</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
          >
            Migdal Impex: Connecting manufacturers and wholesalers through seamless international trade and logistics solutions.
          </motion.p>

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <button className="bg-primary hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-bold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg">
              Explore Services <ArrowRight size={20} />
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white/20 px-8 py-4 rounded-lg font-bold transition-all">
              Contact Sales
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gray-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: index * 0.1 }}
                  className="text-4xl md:text-6xl font-black text-primary mb-2"
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-500 dark:text-gray-400 font-bold uppercase text-xs tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-dark dark:text-white mb-4 uppercase">
              Why Migdal Impex?
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              transition={{ duration: 1 }}
              className="h-1.5 bg-secondary mx-auto rounded-full"
            ></motion.div>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-3 gap-12"
          >
            {[
              { icon: <ShieldCheck className="w-12 h-12 text-secondary" />, title: "Secure Transactions", desc: "Every shipment is insured and tracked with industry-leading security protocols." },
              { icon: <Ship className="w-12 h-12 text-secondary" />, title: "Logistics Mastery", desc: "Optimized routes ensuring your goods arrive faster and more cost-effectively across borders." },
              { icon: <BarChart3 className="w-12 h-12 text-secondary" />, title: "Market Insights", desc: "Real-time data analytics to help you navigate international trade laws and market shifts." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                whileHover="hover"
                variants={cardHover}
                className="p-10 border border-gray-100 dark:border-gray-800 rounded-3xl bg-gray-50 dark:bg-slate-800/50 transition-colors hover:bg-white dark:hover:bg-slate-800"
              >
                <motion.div 
                  initial={{ rotate: -10 }}
                  whileInView={{ rotate: 0 }}
                  className="mb-6 inline-block"
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-2xl font-bold text-dark dark:text-white mb-4 uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;