import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Crown, 
  Home, 
  Briefcase, 
  Tent, 
  Network 
} from 'lucide-react';

const TrustedIndustries = () => {
  // Animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const industries = [
    {
      icon: Building2,
      title: "Hotels & Resorts",
      description: "Comprehensive tools for full-service properties and luxury resorts."
    },
    {
      icon: Crown,
      title: "Boutique & Heritage Properties",
      description: "Personalized management for unique, culturally rich stays."
    },
    {
      icon: Home,
      title: "Guesthouses & Homestays",
      description: "Simplified operations for intimate, host-driven accommodations."
    },
    {
      icon: Briefcase,
      title: "Business Hotels & Extended Stay",
      description: "Streamlined corporate bookings and long-term folio management."
    },
    {
      icon: Tent,
      title: "Lodges & Budget Accommodations",
      description: "Cost-effective, essential tools for high-volume, quick-turnover stays."
    },
    {
      icon: Network,
      title: "Hospitality Chains & Groups",
      description: "Multi-property dashboards and centralized control for growing brands."
    }
  ];

  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 left-0 w-[40vw] h-[40vh] bg-indigo-900/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[30vw] h-[30vh] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- TOP SECTION: Company Mission & Trust --- */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6 backdrop-blur-sm"
          >
            Trusted by Growing Hospitality Businesses
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light"
          >
            <strong className="text-white font-semibold">AARITAURA PRIVATE LIMITED</strong> is a newly incorporated company with a clear mission: to be the go-to technology partner for hospitality businesses across India. 
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-slate-400 mt-6 max-w-3xl mx-auto"
          >
            Our founding team brings together domain expertise in software engineering, hotel operations, and business strategy - all dedicated to delivering a product that is intuitive, reliable, and impactful.
          </motion.p>

          {/* Decorative Divider */}
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-px w-full max-w-md mx-auto bg-gradient-to-r from-transparent via-white/20 to-transparent mt-12"
          />
        </div>

        {/* --- BOTTOM SECTION: Industries We Serve Grid --- */}
        <div className="mt-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-white text-center mb-12"
          >
            Industries <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">We Serve</span>
          </motion.h3>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {industries.map((industry, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="group p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(79,70,229,0.1)] flex flex-col items-center text-center sm:items-start sm:text-left sm:flex-row gap-5"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-white group-hover:scale-110 group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-300 shadow-lg">
                  <industry.icon size={26} strokeWidth={1.5} />
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {industry.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default TrustedIndustries;