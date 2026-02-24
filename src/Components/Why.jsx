import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Landmark,
  TrendingUp,
  Zap,
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';

const WhyAaritaura = () => {
  // --- Animation Variants ---

  // Container controls the staggering of children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Delay between each item appearing
      },
    },
  };

  // Animation for text elements and feature cards
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  // Animation specifically for the image coming from the right
  const imageVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.95 },
    visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.8, ease: 'easeOut', delay: 0.2 } },
  };

  // Data for the feature blocks
  const features = [
    {
      icon: LayoutDashboard,
      title: "Unified Platform",
      description: "Manage front desk, housekeeping, billing, and reporting from one single system."
    },
    {
      icon: Landmark, // Using Landmark to represent Indian infrastructure/GST
      title: "Built for India",
      description: "Designed with Indian GST compliance, OTA integration, and regional scalability in mind."
    },
    {
      icon: TrendingUp,
      title: "Affordable & Scalable",
      description: "Subscription tiers that grow with your business - no heavy upfront investment."
    },
    {
      icon: Zap,
      title: "Real-Time Intelligence",
      description: "Make data-driven decisions with live dashboards and automated reports."
    },
    {
      icon: HeartHandshake,
      title: "Reliable Support",
      description: "Dedicated onboarding and customer support to ensure smooth adoption."
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-slate-950">
      
      {/* Subtle Background Gradients for continuity */}
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vh] bg-indigo-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[20vw] h-[40vh] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          className="lg:grid lg:grid-cols-12 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }} // Animate only once when 20% visible
        >

          {/* --- LEFT COLUMN: Text Content --- */}
          <div className="lg:col-span-6 mb-12 lg:mb-0 relative">
             {/* Decorative line */}
            <motion.div variants={itemVariants} className="h-1 w-20 bg-gradient-to-r from-blue-500 to-indigo-500 mb-6 rounded-full"></motion.div>
            
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight"
            >
              Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">AARITAURA?</span>
            </motion.h2>

            <motion.div variants={itemVariants} className="prose prose-lg prose-invert text-slate-300 mb-10 leading-relaxed">
              <p className="text-lg font-medium text-white/90 mb-4">
                India's hospitality sector is growing faster than ever - and yet, a large portion of hotels still rely on outdated ledgers, manual check-in sheets, and disconnected spreadsheets.
              </p>
              <p>
                AARITAURA exists to change that. We bring enterprise-grade hotel management technology within reach of every hospitality business, from a single property to a multi-location brand.
              </p>
            </motion.div>

            {/* --- Key Value Propositions Grid --- */}
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 p-3 rounded-xl bg-white/5 border border-white/10 text-indigo-400 group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-300 shadow-sm">
                    <feature.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                      {feature.title}
                      {/* Small check icon for emphasis */}
                      <CheckCircle2 size={16} className="text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity delay-100" />
                    </h3>
                    <p className="text-slate-400 text-sm leading-snug">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* --- RIGHT COLUMN: Contextual Image --- */}
          <motion.div 
            variants={imageVariants}
            className="lg:col-span-6 relative"
          >
            {/* Glowing backdrop behind image */}
             <div className="absolute inset-0 translate-x-4 translate-y-4 bg-gradient-to-tr from-indigo-600/30 to-blue-600/30 blur-[40px] rounded-3xl -z-10"></div>
             
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl backdrop-blur-sm group">
                {/* Image Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent z-10 pointer-events-none"></div>
              
              {/* Contextual Image: A modern tablet showing data in a nice hotel lobby setting */}
              {/* Using a high-quality Unsplash placeholder suitable for the context */}
              <img 
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Modern Hotel Management on a Tablet" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                style={{ minHeight: '500px', maxHeight: '650px' }}
              />

               {/* Optional: A small floating badge on the image */}
               <div className="absolute bottom-8 left-8 z-20 bg-slate-900/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-lg max-w-[260px]">
                 <p className="text-white font-semibold flex items-center gap-2 mb-1">
                   <Zap size={18} className="text-yellow-400" fill="currentColor" />
                   Zero Setup Friction
                 </p>
                 <p className="text-slate-400 text-xs">From outdated ledgers to digital check-ins in minutes.</p>
               </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default WhyAaritaura;