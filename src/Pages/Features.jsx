import React from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, 
  CalendarDays, 
  SprayCan, 
  Receipt, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Link as LinkIcon, 
  BarChart3, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const Features = () => {
  // --- Animation Variants ---
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // --- Grid Features Data ---
  const gridFeatures = [
    {
      icon: CalendarDays,
      title: "Reservation & Room Management",
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      points: [
        "Color-coded room rack with drag-and-drop",
        "Group reservation & room block allocation",
        "Waitlist management for fully booked periods",
        "Automatic rate application based on season",
        "Overbooking management & inventory controls",
        "Tentative and confirmed statuses"
      ]
    },
    {
      icon: Receipt,
      title: "Billing & Financial Management",
      color: "text-indigo-400",
      bgColor: "bg-indigo-500/10",
      points: [
        "Fully GST-compliant invoice generation",
        "E-invoicing (IRN generation) support",
        "Multiple payment modes & OTA settlement",
        "Split billing across folios or payees",
        "Advance deposit & credit limit controls",
        "Automated night audit & day-end reports"
      ]
    },
    {
      icon: TrendingUp,
      title: "Revenue Management",
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      points: [
        "Dynamic pricing rules based on demand",
        "Rate plan management with blackout dates",
        "Package creation (B&B, Corporate, etc.)",
        "Discount workflows with authorization",
        "RevPAR, ADR, and Occupancy % tracking"
      ]
    },
    {
      icon: Users,
      title: "Guest Experience",
      color: "text-pink-400",
      bgColor: "bg-pink-500/10",
      points: [
        "Digital check-in link via SMS or WhatsApp",
        "Automated pre-arrival communication",
        "In-stay service request portal via QR code",
        "Digital checkout and e-invoice delivery",
        "Feedback collection & satisfaction tracking"
      ]
    },
    {
      icon: ShieldCheck,
      title: "Security & Compliance",
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      points: [
        "Role-based access control & permissions",
        "Audit trail for all user transactions",
        "C-Form & FRRO compliance for foreigners",
        "Data encryption in transit and at rest",
        "Automated backups & session management"
      ]
    },
    {
      icon: LinkIcon,
      title: "Integration Capabilities",
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      points: [
        "OTA channel manager bidirectional sync",
        "Payment gateway for online bookings",
        "Tally and accounting software export",
        "Electronic door lock integration",
        "WhatsApp Business API & 3rd-party POS"
      ]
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
        
        
        
        <motion.div initial="hidden" animate="visible" variants={fadeUpVariant} className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6 backdrop-blur-sm">
            <Sparkles size={16} /> Platform Capabilities
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Features built for the <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              real world of hospitality
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            AARITAURA HMS is engineered with a feature set that reflects the operational complexity of a modern hotel. Here is a detailed breakdown of our core capabilities.
          </p>
        </motion.div>
      </section>

      {/* --- 2. HIGHLIGHTED SECTIONS (With Images) --- */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 z-10 relative">
        
        {/* Highlight 1: Front Office (Image Right) */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUpVariant} className="order-2 lg:order-1">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
              <Monitor size={28} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Front Office Management</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              The front office is the nerve center of any hotel. AARITAURA provides a comprehensive module that enables reception staff to handle all guest interactions efficiently and accurately.
            </p>
            <ul className="space-y-4">
              {[
                "Walk-in, phone, and online reservation handling from a unified screen",
                "ID capture and guest registration form (C-Form) generation",
                "Early check-in and late check-out management with configurable charges",
                "Room upgrade, room change, and room block management",
                "Key card integration support for leading electronic lock systems",
                "Complimentary room and corporate rate management",
                "Multi-currency billing and foreign exchange rate posting"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-indigo-500 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={fadeUpVariant} className="order-1 lg:order-2 relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1556745753-b2904692b3cd?auto=format&fit=crop&q=80&w=1000" 
              alt="Hotel Front Desk" 
              className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </motion.div>

        {/* Highlight 2: Housekeeping (Image Left) */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUpVariant} className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?auto=format&fit=crop&q=80&w=1000" 
              alt="Clean Hotel Room" 
              className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          <motion.div variants={fadeUpVariant}>
            <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6">
              <SprayCan size={28} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Housekeeping Module</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Maintain the highest standards of cleanliness with real-time room tracking and automated task generation.
            </p>
            <ul className="space-y-4">
              {[
                "Real-time room status tracking: Dirty, Clean, Inspected, Out of Order",
                "Automated housekeeping task generation on checkout",
                "Room assignment to attendants with priority flags",
                "Lost and found management with digital log",
                "Linen and amenity inventory tracking",
                "Housekeeping performance reports by attendant"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-teal-500 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

      </section>

      {/* --- 3. FEATURE GRID (Bento Box Style) --- */}
      <section className="py-24 relative z-10 bg-[#0a0f16] border-t border-white/5 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Operational Modules</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Everything you need to run your property seamlessly, from finances to integrations.</p>
          </div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {gridFeatures.map((feature, index) => (
              <motion.div key={index} variants={fadeUpVariant} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10 transition-colors group">
                <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center ${feature.color} mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-6">{feature.title}</h3>
                <ul className="space-y-3">
                  {feature.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-600 flex-shrink-0" />
                      <span className="text-sm text-slate-400 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* --- 4. HIGHLIGHT 3: Analytics (Wide Bottom Section) --- */}
      <section className="py-24 relative z-10 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[50vw] h-[50vh] bg-indigo-900/20 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="relative rounded-[2.5rem] bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-indigo-500/20 p-8 md:p-12 lg:p-16 overflow-hidden">
            
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                  <BarChart3 size={28} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Reporting & Analytics</h2>
                <ul className="space-y-4">
                  {[
                    "50+ pre-built operational and financial reports",
                    "Custom report builder with drag-and-drop column selection",
                    "Executive dashboard with KPI tiles: Occupancy, Revenue, ARR, RevPAR",
                    "Segment-wise revenue analysis: FIT, corporate, group, OTA",
                    "Month-on-month and year-on-year trend visualization",
                    "Export to PDF, Excel, and CSV formats"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-indigo-400 mt-1 flex-shrink-0" />
                      <span className="text-slate-300 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Analytics Dashboard" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-indigo-900/20 mix-blend-overlay" />
              </div>
            </div>

          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Features;