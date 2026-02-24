import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Network, 
  UtensilsCrossed, 
  HeartHandshake, 
  LineChart, 
  Smartphone,
  CheckCircle2,
  Cloud,
  Server,
  Sparkles
} from 'lucide-react';

const Products = () => {
  // --- Animation Variants ---
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // --- Product Data ---
  const products = [
    {
      id: "01",
      title: "AARITAURA HMS Core",
      subtitle: "Hotel Management System",
      icon: Building2,
      description: "The flagship product. AARITAURA HMS Core is a full-featured hotel management system that serves as the operational backbone of your property. It handles reservations, room management, front desk operations, billing, and reporting in one unified interface.",
      features: [
        "Single-screen check-in and check-out workflow",
        "Visual room rack with live occupancy status",
        "Reservation management with group booking support",
        "Automatic room assignment and housekeeping triggers",
        "Folio management with split billing and advance deposits",
        "Night audit automation and day-end reporting",
        "GST-compliant invoice generation with e-invoice support"
      ],
      color: "from-blue-600 to-indigo-600"
    },
    {
      id: "02",
      title: "AARITAURA Channel Manager",
      subtitle: "OTA & Distribution Module",
      icon: Network,
      description: "Manage your room inventory across multiple Online Travel Agents (OTAs) from a single dashboard. Provides real-time two-way synchronization of rates and availability, eliminating overbooking and manual update errors.",
      features: [
        "Integration with OTAs (MakeMyTrip, Goibibo, Booking.com, Agoda, etc.)",
        "Real-time rate parity management across all connected channels",
        "Bulk update of room types, rates, and restrictions",
        "Reservation auto-import into HMS Core",
        "Performance analytics per OTA channel"
      ],
      color: "from-indigo-600 to-purple-600"
    },
    {
      id: "03",
      title: "AARITAURA POS",
      subtitle: "Point-of-Sale for Food & Beverage",
      icon: UtensilsCrossed,
      description: "A hospitality-native POS system for restaurant, bar, banquet, and in-room dining operations. Fully integrated with HMS Core for seamless room charge posting.",
      features: [
        "Table management and order taking with KOT flow",
        "Menu management with dynamic pricing and item variants",
        "Direct room charge posting and settlement integration",
        "Day-end settlement, shift reports, and cash reconciliation",
        "GST-compliant billing for restaurant and banquet operations"
      ],
      color: "from-purple-600 to-fuchsia-600"
    },
    {
      id: "04",
      title: "AARITAURA GRM",
      subtitle: "Guest Relationship Management",
      icon: HeartHandshake,
      description: "Build lasting relationships with your guests. This module captures guest preferences, stay history, feedback, and loyalty data to help you deliver personalized experiences at every touchpoint.",
      features: [
        "Guest profile management with stay history and preferences",
        "Pre-arrival communication and welcome message automation",
        "Post-checkout feedback collection and satisfaction tracking",
        "Birthday and anniversary recognition triggers",
        "Repeat guest identification and loyalty tagging"
      ],
      color: "from-pink-600 to-rose-600"
    },
    {
      id: "05",
      title: "AARITAURA Analytics",
      subtitle: "Business Intelligence & Reporting",
      icon: LineChart,
      description: "Turn your hotel's operational data into actionable intelligence. Delivers real-time dashboards, customizable reports, and revenue performance metrics to help owners make informed decisions.",
      features: [
        "Revenue, occupancy, ADR, and RevPAR tracking",
        "Department-wise performance reports (rooms, F&B, banquets)",
        "Forecasting and demand trend analysis",
        "Expense tracking and cost control reports",
        "Scheduled report delivery via email"
      ],
      color: "from-emerald-600 to-teal-600"
    },
    {
      id: "06",
      title: "AARITAURA MobileOps",
      subtitle: "Staff Mobile Application",
      icon: Smartphone,
      description: "Empower your operations staff with mobile tools. Enables housekeeping, maintenance, and front desk staff to receive, update, and complete tasks in real time - right from their smartphones.",
      features: [
        "Housekeeping task assignment and room status update",
        "Maintenance request creation and resolution tracking",
        "Real-time notifications and inter-department messaging",
        "Guest request fulfillment tracking",
        "Attendance and shift management"
      ],
      color: "from-cyan-600 to-blue-600"
    }
  ];

  return (
    <div className="bg-slate-950 min-h-screen pt-20 overflow-hidden">
      
     <section className="relative py-20 lg:py-28 flex items-center justify-center text-center">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop')` }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-950/80 via-slate-950/95 to-slate-950" />
        
        
        <motion.div 
          initial="hidden" animate="visible" variants={fadeUpVariant}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6 backdrop-blur-sm">
            <Sparkles size={16} /> Our Product Suite
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            A seamlessly integrated <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              hospitality ecosystem
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            AARITAURA offers a comprehensive suite of hotel management software solutions, each designed to address a specific operational area of a hospitality property. Together, they power every department of your hotel.
          </p>
        </motion.div>
      </section>

      {/* --- 2. PRODUCT SUITE (Stacked Cards) --- */}
      <section className="relative py-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={staggerContainer}
          className="space-y-12"
        >
          {products.map((product, index) => (
            <motion.div 
              key={product.id} 
              variants={fadeUpVariant}
              className="group relative p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 overflow-hidden"
            >
              {/* Top Gradient Line */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${product.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
              
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                
                {/* Left Side: Info */}
                <div className="lg:col-span-5 relative">
                  <span className="text-7xl font-black text-white/[0.03] absolute -top-8 -left-4 pointer-events-none select-none">
                    {product.id}
                  </span>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                      <product.icon size={28} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{product.title}</h3>
                    <h4 className="text-indigo-400 font-medium mb-4 text-sm uppercase tracking-wider">{product.subtitle}</h4>
                    <p className="text-slate-400 leading-relaxed text-base">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Right Side: Features List */}
                <div className="lg:col-span-7 lg:pl-8 lg:border-l border-white/10">
                  <h5 className="text-white font-semibold mb-6 flex items-center gap-2">
                    Key Features
                  </h5>
                  <ul className="space-y-4">
                    {product.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3">
                        <div className="mt-1 flex-shrink-0 text-indigo-500 group-hover:text-indigo-400 transition-colors">
                          <CheckCircle2 size={20} />
                        </div>
                        <span className="text-slate-300 leading-relaxed text-sm md:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- 3. DEPLOYMENT OPTIONS --- */}
      <section className="relative py-24 bg-[#0a0f16] border-t border-white/5 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="text-3xl md:text-4xl font-bold text-white mb-4">
              Flexible Deployment Options
            </motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="text-slate-400 max-w-2xl mx-auto text-lg">
              Choose the infrastructure that best fits your property's IT requirements and connectivity landscape.
            </motion.p>
          </div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Cloud Hosted */}
            <motion.div variants={fadeUpVariant} className="p-8 md:p-10 rounded-3xl bg-gradient-to-br from-blue-900/10 to-indigo-900/5 border border-blue-500/20 hover:border-blue-500/40 transition-colors relative overflow-hidden group">
              <Cloud size={120} className="absolute -bottom-10 -right-10 text-blue-500/5 group-hover:text-blue-500/10 transition-colors duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
                  <Cloud size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Cloud-Hosted (SaaS)</h3>
                <p className="text-slate-300 leading-relaxed">
                  Access AARITAURA HMS from any device, anywhere, without managing any infrastructure. Our cloud-hosted deployment offers automatic updates, built-in data redundancy, and scalable performance - ideal for single properties and growing chains alike.
                </p>
              </div>
            </motion.div>

            {/* On-Premise */}
            <motion.div variants={fadeUpVariant} className="p-8 md:p-10 rounded-3xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700 hover:border-slate-500 transition-colors relative overflow-hidden group">
              <Server size={120} className="absolute -bottom-10 -right-10 text-slate-500/5 group-hover:text-slate-500/10 transition-colors duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-slate-700/50 flex items-center justify-center text-slate-300 mb-6">
                  <Server size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">On-Premise</h3>
                <p className="text-slate-300 leading-relaxed">
                  For properties with specific data sovereignty or connectivity requirements, we offer on-premise deployment with full support for local server setup, configuration, and maintenance.
                </p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default Products;