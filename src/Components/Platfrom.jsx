import React from 'react';
import { motion } from 'framer-motion';
import { 
  CalendarCheck, 
  BedDouble, 
  UtensilsCrossed, 
  Receipt, 
  Globe, 
  Users, 
  BarChart3 
} from 'lucide-react';

const PlatformHighlights = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const highlights = [
    {
      icon: CalendarCheck,
      title: "Front Office & Reservation Management",
      description: "Seamlessly manage bookings, walk-ins, and guest check-ins with an intuitive front desk interface."
    },
    {
      icon: BedDouble,
      title: "Housekeeping & Room Status Tracking",
      description: "Keep your property pristine with real-time room status updates and automated task assignments."
    },
    {
      icon: UtensilsCrossed,
      title: "Point-of-Sale (POS) Integration",
      description: "Unified F&B management for your restaurants, cafes, and room service directly linked to guest folios."
    },
    {
      icon: Receipt,
      title: "GST-Compliant Billing & Invoicing",
      description: "Generate error-free, automated tax invoices configured specifically for Indian hospitality standards."
    },
    {
      icon: Globe,
      title: "Channel Manager & OTA Connectivity",
      description: "Sync your inventory across Agoda, MakeMyTrip, Booking.com, and more to prevent double bookings."
    },
    {
      icon: Users,
      title: "Guest Relationship Management",
      description: "Build loyalty with personalized guest profiles, stay histories, and automated communication."
    }
  ];

  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      
      {/* Background glow for theme consistency */}
      <div className="absolute top-0 right-1/4 w-[30vw] h-[30vh] bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[30vw] h-[30vh] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-sm font-medium mb-6"
          >
            Platform Highlights
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight"
          >
            Everything you need to run <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              your property effortlessly
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-400"
          >
            Our hotel management software suite covers the full operational lifecycle of a hospitality property, giving you complete control.
          </motion.p>
        </div>

        {/* Highlights Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {highlights.map((item, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-all duration-300 hover:shadow-[0_0_30px_rgba(79,70,229,0.1)] hover:-translate-y-1"
            >
              {/* Hover Top Border Glow */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
              
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon size={24} />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>
              
              <p className="text-slate-400 leading-relaxed text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}

          {/* 7th Feature: Wide Card for Analytics (Spans across columns on large screens) */}
          <motion.div 
            variants={cardVariants}
            className="group relative p-8 rounded-2xl bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300 lg:col-span-3 md:col-span-2 flex flex-col md:flex-row items-start md:items-center gap-6 hover:shadow-[0_0_40px_rgba(79,70,229,0.15)]"
          >
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 group-hover:scale-110 transition-transform duration-300">
              <BarChart3 size={32} />
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-2xl font-bold text-white">
                  Analytics, Reports & Revenue Management
                </h3>
                <span className="hidden md:inline-flex px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                  Core Feature
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed max-w-4xl">
                Make smarter business decisions with comprehensive, real-time data. Track occupancy rates, RevPAR, track daily cash flows, and forecast future revenue with our advanced analytics engine.
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default PlatformHighlights;