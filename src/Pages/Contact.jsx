import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Mail, 
  Clock, 
  LifeBuoy, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  Globe, 
  MessageSquare,
  Building2
} from 'lucide-react';

const Contact = () => {
  // Form States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // FAQ State (tracks which FAQ is open)
  const [openFaq, setOpenFaq] = useState(null);

  // --- Animation Variants ---
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // --- Handle Form Submission (Simulated without alert) ---
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulating an API call/network request (1.5 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Optional: Reset form after 5 seconds
      // setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  // --- FAQ Data ---
  const faqs = [
    {
      question: "Is AARITAURA HMS suitable for small hotels?",
      answer: "Absolutely. Our Starter Plan is specifically designed for small properties with up to 20 rooms. It includes all the essential tools needed to manage reservations, billing, and guest operations - at a price point that makes sense for independent hoteliers."
    },
    {
      question: "Do I need any special hardware to run AARITAURA HMS?",
      answer: "No. Our cloud-hosted SaaS platform runs on any modern web browser on a desktop, laptop, or tablet. You do not need to invest in dedicated servers or specialized hardware to get started."
    },
    {
      question: "How long does onboarding take?",
      answer: "For most single-property deployments, the onboarding process - including data setup, staff training, and go-live - is completed within 3 to 5 business days. Larger or more complex deployments may take up to 2 weeks."
    },
    {
      question: "Is my data secure?",
      answer: "Yes. Data security is a foundational priority for us. AARITAURA HMS uses encrypted data storage and transmission, role-based access controls, and regular automated backups. Our cloud infrastructure is hosted on enterprise-grade, highly available server environments."
    },
    {
      question: "Can I migrate my existing data to AARITAURA HMS?",
      answer: "Yes. Our onboarding team will assist you in migrating your guest profiles, reservation history, and room configuration data from your existing system or spreadsheets into AARITAURA HMS."
    },
    {
      question: "Does AARITAURA HMS support GST billing?",
      answer: "Yes. Our billing module is fully GST-compliant and supports CGST, SGST, and IGST calculations based on the place of supply rules applicable in India. E-invoicing (IRN) support is also available for eligible transactions."
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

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
        <motion.div initial="hidden" animate="visible" variants={fadeUpVariant} className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6 backdrop-blur-sm">
            <MessageSquare size={16} /> Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            We would love to hear from you. Whether you are exploring our platform for the first time, need support for an existing account, or want to discuss a custom enterprise solution - our team is ready to assist.
          </p>
        </motion.div>
      </section>

      {/* --- 2. CONTACT INFO & FORM GRID --- */}
      <section className="relative pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Contact Details Cards */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="lg:col-span-5 space-y-6"
          >
            {/* Address Card */}
            <motion.div variants={fadeUpVariant} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Registered Office</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                C/o Rita Singh, Kali Devi Mirzapur Road,<br />
                Gopiganj, Sant Ravidas Nagar,<br />
                Gyanpur, Uttar Pradesh, India – 221303
              </p>
            </motion.div>

            {/* General Inquiries */}
            <motion.div variants={fadeUpVariant} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">General Inquiries</h3>
              <p className="text-slate-400 leading-relaxed text-sm mb-4">
                For product information, demo requests, and partnership inquiries:
              </p>
              <div className="space-y-2">
                <a href="mailto:info@aaritaurahms.in" className="flex items-center gap-3 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                  <Mail size={16} /> info@aaritaurahms.in
                </a>
                <a href="https://www.aaritaurahms.in" className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Globe size={16} /> www.aaritaurahms.in
                </a>
              </div>
            </motion.div>

            {/* Customer Support */}
            <motion.div variants={fadeUpVariant} className="p-8 rounded-3xl bg-gradient-to-br from-indigo-900/20 to-purple-900/10 border border-indigo-500/20 hover:border-indigo-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                <LifeBuoy size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Customer Support</h3>
              <p className="text-slate-300 leading-relaxed text-sm mb-4">
                For technical support, onboarding assistance, and account queries:
              </p>
              <div className="space-y-3">
                <a href="mailto:support@aaritaurahms.in" className="flex items-center gap-3 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                  <Mail size={16} /> support@aaritaurahms.in
                </a>
                <div className="flex items-center gap-3 text-slate-400 text-sm">
                  <Clock size={16} className="text-slate-500" /> 
                  Mon - Sat, 9:00 AM – 6:00 PM IST
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Dynamic Form (No Alerts) */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
            className="lg:col-span-7"
          >
            <div className="relative p-8 md:p-12 rounded-[2.5rem] bg-[#0a0f16] border border-white/10 shadow-2xl overflow-hidden">
              {/* Form Background Glow */}
              <div className="absolute top-0 right-0 w-[40vw] h-[40vh] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

              <h2 className="text-3xl font-bold text-white mb-2 relative z-10">Sales & Demo Requests</h2>
              <p className="text-slate-400 mb-8 relative z-10">
                Ready to see AARITAURA HMS in action? Fill out the form below and our hospitality solutions specialists will schedule a personalized live demo.
              </p>

              <AnimatePresence mode="wait">
                {/* SUCCESS STATE UI (Replaces form when submitted) */}
                {isSubmitted ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-16 px-4 bg-emerald-500/5 rounded-3xl border border-emerald-500/20"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Sent Successfully!</h3>
                    <p className="text-slate-400 max-w-md mx-auto">
                      Thank you for reaching out to AARITAURA. Our team has received your request and will contact you shortly to schedule your demo.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="mt-8 px-6 py-2 rounded-full border border-white/10 text-slate-300 hover:bg-white/5 transition-colors text-sm font-medium"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  
                  /* ACTUAL FORM */
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6 relative z-10"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                        <input required type="text" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:bg-white/[0.05] transition-colors" placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                        <input required type="email" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:bg-white/[0.05] transition-colors" placeholder="john@hotel.com" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">How can we help you?</label>
                      <textarea required rows="4" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:bg-white/[0.05] transition-colors resize-none" placeholder="Tell us about your requirements or preferred time for a demo..."></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>Request a Demo <Send size={20} /></>
                      )}
                    </button>
                    
                    <p className="text-center text-sm text-slate-500 mt-4">
                      Or email us directly at <a href="mailto:info@aaritaurahms.in" className="text-indigo-400 hover:underline">info@aaritaurahms.in</a>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>
      </section>

      {/* --- 4. INTERACTIVE FAQ SECTION --- */}
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-lg">Everything you need to know about the product and onboarding.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index} 
              initial={false}
              className="border border-white/10 bg-[#0a0f16] rounded-2xl overflow-hidden hover:border-white/20 transition-colors"
            >
              <button 
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-medium text-white pr-4">{faq.question}</span>
                <motion.div 
                  animate={{ rotate: openFaq === index ? 180 : 0 }} 
                  transition={{ duration: 0.3 }}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 text-indigo-400"
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openFaq === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-slate-400 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Contact;