import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Sparkles, 
  Building, 
  Hotel, 
  Building2, 
  Castle, 
  PlusCircle, 
  ArrowRight,
  Play
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  // --- Animation Variants ---
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // --- Pricing Plans Data ---
  const plans = [
    {
      name: "Starter Plan",
      target: "Up to 20 Rooms",
      icon: Building,
      description: "Ideal for guesthouses, homestays, and small independent hotels taking their first step into digital property management.",
      features: [
        "AARITAURA HMS Core (up to 20 rooms)",
        "Front office, reservations, and billing",
        "GST-compliant invoicing",
        "Standard reports (10 pre-built)",
        "1 user license",
        "Email support (48-hour SLA)",
        "Cloud hosted with daily backups"
      ],
      highlighted: false,
      buttonText: "Get Started"
    },
    {
      name: "Growth Plan",
      target: "21–75 Rooms",
      icon: Hotel,
      description: "Designed for independent hotels, boutique resorts, and growing properties that need a complete management ecosystem.",
      features: [
        "Everything in Starter, plus:",
        "Up to 75 rooms support",
        "Housekeeping module with mobile app",
        "Guest Relationship Management (GRM)",
        "Channel Manager (up to 5 OTAs)",
        "POS module for 1 outlet",
        "25+ reports & basic analytics",
        "Up to 5 user licenses",
        "Priority support (24-hour SLA)"
      ],
      highlighted: true, 
      buttonText: "Start 14-Day Free Trial"
    },
    {
      name: "Professional Plan",
      target: "76–200 Rooms",
      icon: Building2,
      description: "Built for established hotels, resorts, and business properties requiring advanced operational control and revenue optimization.",
      features: [
        "Everything in Growth, plus:",
        "Up to 200 rooms support",
        "Full Analytics suite & executive dashboard",
        "Unlimited OTA channel connections",
        "POS module for up to 3 outlets",
        "Revenue management & dynamic pricing",
        "Multi-language support for front desk",
        "API access for third-party integrations",
        "Up to 20 user licenses",
        "Dedicated account manager (8-hour SLA)"
      ],
      highlighted: false,
      buttonText: "Request a Quote"
    },
    {
      name: "Enterprise Plan",
      target: "Multi-Property Chains",
      icon: Castle,
      description: "Custom-built for hotel chains, resort groups, and hospitality enterprises managing multiple properties under one brand.",
      features: [
        "Everything in Professional, plus:",
        "Unlimited properties under unified dashboard",
        "Centralized reporting & group analytics",
        "Centralized rate management",
        "Custom integrations & development support",
        "SLA-backed uptime guarantee",
        "Onsite onboarding and staff training",
        "Custom branding options",
        "Dedicated infrastructure & security"
      ],
      highlighted: false,
      buttonText: "Contact Enterprise Sales"
    }
  ];

  // --- Add-on Modules Data ---
  const addons = [
    "AARITAURA GRM - Guest Relationship Management",
    "AARITAURA Analytics Pro - Advanced BI & Forecasting",
    "Additional POS Outlet Licenses",
    "Additional OTA Channel Connections",
    "WhatsApp Communication Integration",
    "On-Premise Deployment Setup"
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Simple, Transparent <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              Pricing for Every Scale
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed mb-10">
            At AARITAURA, we believe that powerful hotel technology should not be the exclusive privilege of large chains. Our pricing is tailored to the scale of your property - with no hidden charges and no surprise overage bills.
          </p>

          
        </motion.div>
      </section>

      {/* --- 2. PRICING CARDS --- */}
      <section className="relative pb-24 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 items-start"
        >
          {plans.map((plan, index) => (
            <motion.div 
              key={index} 
              variants={fadeUpVariant}
              className={`relative flex flex-col h-full rounded-3xl p-8 transition-all duration-300 ${
                plan.highlighted 
                  ? 'bg-gradient-to-b from-indigo-900/40 to-slate-900 border-2 border-indigo-500/50 shadow-[0_0_40px_rgba(99,102,241,0.2)] lg:-translate-y-4' 
                  : 'bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10'
              }`}
            >
              {/* Most Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                  Most Popular
                </div>
              )}

              {/* Card Header */}
              <div className="mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${plan.highlighted ? 'bg-indigo-500/20 text-indigo-400' : 'bg-white/5 text-slate-300'}`}>
                  <plan.icon size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-indigo-400 font-medium text-sm mb-4">{plan.target}</p>
                <p className="text-slate-400 text-sm leading-relaxed h-16">{plan.description}</p>
              </div>

              {/* Pricing Context */}
              <div className="mb-8 pb-8 border-b border-white/10 flex flex-col items-start justify-center min-h-[80px]">
                <div>
                  <span className="text-3xl font-bold text-white">Custom</span>
                  <span className="text-slate-500 text-sm ml-2">/ property</span>
                </div>
              </div>

              {/* Features List */}
              <div className="flex-grow mb-8">
                <ul className="space-y-4">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className={`mt-0.5 flex-shrink-0 ${fIndex === 0 && plan.name !== "Starter Plan" ? 'text-white' : 'text-indigo-500'}`} />
                      <span className={`text-sm leading-relaxed ${fIndex === 0 && plan.name !== "Starter Plan" ? 'text-white font-semibold' : 'text-slate-300'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Link (Now redirects to /contact) */}
              <Link 
                to="/contact"
                className={`block text-center w-full py-4 rounded-xl font-bold text-sm transition-all ${
                  plan.highlighted 
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02]' 
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {plan.buttonText}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- 3. ADD-ON MODULES --- */}
      <section className="py-20 bg-[#0a0f16] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Add-On Modules</h2>
            <p className="text-slate-400">Available to customize and expand any base plan to fit your exact needs.</p>
          </div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {addons.map((addon, index) => (
              <motion.div key={index} variants={fadeUpVariant} className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-colors group">
                <div className="flex-shrink-0 text-indigo-500 group-hover:scale-110 transition-transform">
                  <PlusCircle size={24} />
                </div>
                <span className="text-slate-300 text-sm font-medium">{addon}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- 4. FREE TRIAL & DEMO CTA BANNER --- */}
      <section className="py-24 relative z-10 overflow-hidden">
        {/* Glow behind the CTA */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="relative p-10 md:p-14 rounded-[2.5rem] bg-gradient-to-br from-indigo-900/40 via-slate-900 to-blue-900/40 border border-indigo-500/30 shadow-2xl overflow-hidden text-center"
          >
            {/* Sparkle decorative icons */}
            <Sparkles size={100} className="absolute -top-6 -left-6 text-indigo-500/10 rotate-12" />
            <Sparkles size={100} className="absolute -bottom-6 -right-6 text-blue-500/10" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-block px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-bold uppercase tracking-wider mb-6">
                No Credit Card Required
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Start your 14-Day Free Trial</h2>
              <p className="text-lg text-slate-300 mb-10 leading-relaxed">
                We offer a no-obligation, fully functional 14-day free trial on our <strong className="text-white">Growth Plan</strong>. Our onboarding team will set up your property configuration, train your staff, and ensure you are ready to go live - at no cost.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {/* Now redirects to /contact */}
                <Link 
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-950 font-bold text-lg hover:bg-slate-200 transition-colors shadow-lg hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
                >
                  Start Free Trial <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                
                
              </div>
              
              <p className="mt-6 text-sm text-slate-500">
                Or email us directly at <a href="mailto:info@aaritaurahms.in" className="text-indigo-400 hover:underline">info@aaritaurahms.in</a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Pricing;