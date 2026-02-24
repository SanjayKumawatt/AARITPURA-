import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Target, Eye, Sparkles, Compass } from 'lucide-react';

const OurStory = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vh] bg-purple-900/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[50vh] bg-indigo-900/10 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Grid Pattern subtle overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="lg:grid lg:grid-cols-12 lg:gap-16 items-start"
        >
          
          {/* --- LEFT COLUMN: Sticky Header & Badge --- */}
          <div className="lg:col-span-5 mb-12 lg:mb-0 lg:sticky lg:top-32">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
              <Compass size={16} />
              About The Company
            </motion.div>
            
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]"
            >
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">Story</span>
            </motion.h2>

            <motion.div 
              variants={itemVariants}
              className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-sm relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-indigo-500" />
              <MapPin size={24} className="text-indigo-400 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-lg font-semibold text-white mb-2">Proudly Homegrown</h4>
              <p className="text-sm text-slate-400">
                Incorporated and headquartered in <strong className="text-slate-200">Gyanpur, Uttar Pradesh</strong>. We are an Indian technology company building solutions for one of the country's most vital economic sectors.
              </p>
            </motion.div>
          </div>

          {/* --- RIGHT COLUMN: The Narrative --- */}
          <div className="lg:col-span-7 space-y-8 text-base md:text-lg text-slate-300 leading-relaxed">
            <motion.p variants={itemVariants}>
              <strong className="text-white font-semibold">AARITAURA PRIVATE LIMITED</strong> was founded with a singular vision - to make professional-grade hotel management software accessible to every hospitality business in India, regardless of size or location.
            </motion.p>

            <motion.p variants={itemVariants}>
              The name AARITAURA reflects our commitment to craftsmanship, precision, and purposeful innovation. We recognized that Indian hoteliers - especially those operating outside metropolitan cities - often struggle with fragmented operations, lack of technology adoption, and limited access to affordable, localized software solutions. AARITAURA was built to bridge that gap.
            </motion.p>

            <motion.p variants={itemVariants}>
              From day one, our focus has been on understanding the real-world challenges faced by hotel owners, front desk managers, housekeeping staff, and revenue managers. This ground-level understanding shapes every feature we design and every product decision we make.
            </motion.p>
          </div>

        </motion.div>

        {/* --- BOTTOM SECTION: Mission & Vision Cards --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-24 grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          {/* Mission Card */}
          <motion.div 
            variants={cardVariants}
            className="group relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-blue-900/20 to-indigo-900/10 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] overflow-hidden"
          >
            {/* Decorative background icon */}
            <Target size={120} className="absolute -bottom-10 -right-10 text-blue-500/5 group-hover:text-blue-500/10 transition-colors duration-500 rotate-12" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <Target size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-slate-300 leading-relaxed flex-grow">
                To empower hospitality businesses of all sizes across India with intuitive, intelligent, and scalable hotel management technology - enabling them to deliver exceptional guest experiences while operating with efficiency and confidence.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div 
            variants={cardVariants}
            className="group relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-purple-900/20 to-fuchsia-900/10 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] overflow-hidden"
          >
            {/* Decorative background icon */}
            <Eye size={120} className="absolute -bottom-10 -right-10 text-purple-500/5 group-hover:text-purple-500/10 transition-colors duration-500 -rotate-12" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Eye size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-slate-300 leading-relaxed flex-grow">
                To become India's most trusted hotel management software platform, driving the digital transformation of the hospitality industry - from Tier-1 cities to Tier-3 towns - and setting new benchmarks for operational excellence in the sector.
              </p>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default OurStory;