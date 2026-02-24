import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Eye, 
  Lightbulb, 
  Sparkles, 
  ShieldCheck, 
  HeartHandshake, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  Briefcase, 
  Globe 
} from 'lucide-react';

const About = () => {
  // Animation Variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const coreValues = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We are committed to continuous improvement and staying ahead of industry trends. Our product roadmap is shaped by emerging technologies and the evolving needs of modern hoteliers."
    },
    {
      icon: Sparkles,
      title: "Simplicity",
      description: "Technology should simplify work, not complicate it. Every feature in our platform is designed to be intuitive enough for a front desk receptionist and powerful enough for a revenue manager."
    },
    {
      icon: ShieldCheck,
      title: "Integrity",
      description: "We build trust through transparency - in our pricing, in our commitments, and in how we handle client data. Our clients' confidence is our most valued asset."
    },
    {
      icon: HeartHandshake,
      title: "Customer-Centricity",
      description: "We exist to serve our clients. Our support teams, product designers, and engineers work hand-in-hand with hoteliers to ensure that our software genuinely solves real problems."
    },
    {
      icon: MapPin,
      title: "India-First",
      description: "We understand the unique regulatory landscape, operational nuances, and market dynamics of Indian hospitality. Our platform is built with Indian compliance requirements, OTA ecosystems, and regional diversity in mind."
    }
  ];

  const differentiators = [
    "Deep industry focus: We serve only the hospitality sector, which means our entire product effort is concentrated on your needs.",
    "Indian compliance built-in: GST invoicing, e-invoicing support, and state-specific requirements are native to our platform.",
    "Offline-capable design: Understanding connectivity challenges in Tier-2 and Tier-3 locations, our system supports offline operation with automatic sync.",
    "Multi-property architecture: Whether you have 1 property or 50, our platform manages them under a unified dashboard.",
    "Continuous product development: We release regular updates informed by client feedback and industry best practices."
  ];

  return (
    <div className="bg-slate-950 min-h-screen pt-20 overflow-hidden">
      
      {/* --- 1. HERO SECTION --- */}
      <section className="relative py-20 lg:py-28 flex items-center justify-center text-center">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop')` }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-950/80 via-slate-950/95 to-slate-950" />
        
        <motion.div 
          initial="hidden" animate="visible" variants={fadeUpVariant}
          className="relative z-10 max-w-4xl mx-auto px-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6 backdrop-blur-sm">
            About Us
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Empowering the Future of <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              Indian Hospitality
            </span>
          </h1>
        </motion.div>
      </section>

      {/* --- 2. OUR STORY --- */}
      <section className="relative py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-6 text-slate-300 text-lg leading-relaxed">
            <motion.h2 variants={fadeUpVariant} className="text-3xl md:text-4xl font-bold text-white mb-8">Our Story</motion.h2>
            
            <motion.p variants={fadeUpVariant}>
              <strong className="text-white">AARITAURA PRIVATE LIMITED</strong> was founded with a singular vision - to make professional-grade hotel management software accessible to every hospitality business in India, regardless of size or location. Incorporated and headquartered in Gyanpur, Uttar Pradesh, we are proud to be a homegrown Indian technology company building solutions for one of the country's most vital economic sectors.
            </motion.p>
            <motion.p variants={fadeUpVariant}>
              The name AARITAURA reflects our commitment to craftsmanship, precision, and purposeful innovation. We recognized that Indian hoteliers - especially those operating outside metropolitan cities - often struggle with fragmented operations, lack of technology adoption, and limited access to affordable, localized software solutions. AARITAURA was built to bridge that gap.
            </motion.p>
            <motion.p variants={fadeUpVariant}>
              From day one, our focus has been on understanding the real-world challenges faced by hotel owners, front desk managers, housekeeping staff, and revenue managers. This ground-level understanding shapes every feature we design and every product decision we make.
            </motion.p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(79,70,229,0.15)] group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 mix-blend-overlay z-10 transition-opacity group-hover:opacity-0" />
            <img 
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop" 
              alt="Team collaborating on technology" 
              className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>
      </section>

      {/* --- 3. MISSION & VISION --- */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <motion.div variants={fadeUpVariant} className="p-8 md:p-10 rounded-3xl bg-gradient-to-br from-blue-900/20 to-indigo-900/10 border border-blue-500/20 hover:border-blue-500/40 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-slate-300 leading-relaxed">
              To empower hospitality businesses of all sizes across India with intuitive, intelligent, and scalable hotel management technology - enabling them to deliver exceptional guest experiences while operating with efficiency and confidence.
            </p>
          </motion.div>
          {/* Vision */}
          <motion.div variants={fadeUpVariant} className="p-8 md:p-10 rounded-3xl bg-gradient-to-br from-purple-900/20 to-fuchsia-900/10 border border-purple-500/20 hover:border-purple-500/40 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
              <Eye size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-slate-300 leading-relaxed">
              To become India's most trusted hotel management software platform, driving the digital transformation of the hospitality industry - from Tier-1 cities to Tier-3 towns - and setting new benchmarks for operational excellence in the sector.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* --- 4. CORE VALUES --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="text-3xl md:text-4xl font-bold text-white mb-4">Our Core Values</motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="text-slate-400 max-w-2xl mx-auto text-lg">The principles that guide our product, our team, and our relationship with you.</motion.p>
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((value, index) => (
            <motion.div key={index} variants={fadeUpVariant} className={`p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all ${index === 4 ? 'lg:col-span-3 md:col-span-2 lg:w-2/3 mx-auto' : ''}`}>
              <value.icon size={32} className="text-indigo-400 mb-6" />
              <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- 5. WHAT SETS US APART & COMPANY INFO --- */}
      <section className="py-20 relative z-10">
        {/* Glow background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] bg-indigo-900/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: What Sets Us Apart */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-7">
            <motion.h2 variants={fadeUpVariant} className="text-3xl md:text-4xl font-bold text-white mb-6">What Sets Us Apart</motion.h2>
            <motion.p variants={fadeUpVariant} className="text-slate-300 text-lg mb-8 leading-relaxed">
              Unlike generic SaaS platforms that retrofit hotel features, AARITAURA HMS is purpose-built for hospitality. Our software architecture is designed around the operational workflows of a hotel - not the other way around.
            </motion.p>
            
            <div className="space-y-6">
              {differentiators.map((diff, index) => {
                const [title, desc] = diff.split(': ');
                return (
                  <motion.div key={index} variants={fadeUpVariant} className="flex gap-4 group">
                    <div className="mt-1 flex-shrink-0 text-indigo-500 group-hover:scale-110 transition-transform">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg">{title}:</h4>
                      <p className="text-slate-400 leading-relaxed mt-1">{desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Company Information Card */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="lg:col-span-5 relative">
             <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
             <div className="relative p-8 md:p-10 rounded-3xl bg-[#0a0f16] border border-white/10 shadow-xl">
               <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">Company Information</h3>
               
               <ul className="space-y-6">
                 <li>
                   <span className="block text-sm text-slate-500 mb-1 flex items-center gap-2"><Building2 size={14}/> Legal Name</span>
                   <strong className="text-white font-medium">AARITAURA PRIVATE LIMITED</strong>
                 </li>
                 <li>
                   <span className="block text-sm text-slate-500 mb-1 flex items-center gap-2"><Briefcase size={14}/> Type</span>
                   <span className="text-slate-300">Private Limited Company, incorporated under the Companies Act, 2013</span>
                 </li>
                 <li className="grid grid-cols-2 gap-4">
                   <div>
                     <span className="block text-sm text-slate-500 mb-1 flex items-center gap-2"><Globe size={14}/> Country</span>
                     <span className="text-slate-300">India</span>
                   </div>
                   <div>
                     <span className="block text-sm text-slate-500 mb-1">Website</span>
                     <a href="https://www.aaritaurahms.in" className="text-indigo-400 hover:text-indigo-300 transition-colors">www.aaritaurahms.in</a>
                   </div>
                 </li>
                 <li>
                   <span className="block text-sm text-slate-500 mb-1 flex items-center gap-2"><Target size={14}/> Primary Domain</span>
                   <span className="text-slate-300">Hotel Management Software Solutions</span>
                 </li>
                 <li className="pt-4 border-t border-white/10">
                   <span className="block text-sm text-slate-500 mb-2 flex items-center gap-2"><MapPin size={14}/> Registered Office</span>
                   <address className="text-slate-300 not-italic leading-relaxed">
                     C/o Rita Singh, Kali Devi Mirzapur Road,<br />
                     Gopiganj, Sant Ravidas Nagar,<br />
                     Gyanpur, Uttar Pradesh, India – 221303
                   </address>
                 </li>
               </ul>
             </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default About;