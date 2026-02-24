import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Globe, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png"

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <footer className="relative bg-[#050810] pt-20 pb-8 border-t border-white/5 overflow-hidden">

      {/* Background Subtle Glows */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vh] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* --- MAIN FOOTER CONTENT (Asymmetrical Layout) --- */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* LEFT SIDE: Brand, Tagline, Description & Mission (Takes up 5 columns) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={itemVariants}
            className="lg:col-span-5 flex flex-col justify-start"
          >
            <div>
              {/* Logo/Brand Name */}
              <Link to="/" className="flex gap-2 items-center mb-6 group">
                <img src={logo} className='h-13' alt="" />
                <div>
                  <span className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 transition-all duration-500">
                    AARITAURA
                  </span>
                  <span className="block text-xs font-medium text-slate-500 tracking-[0.2em] uppercase mt-1">
                    Private Limited
                  </span>
                </div>
              </Link>

              {/* Main Tagline */}
              <h3 className="text-xl md:text-2xl font-medium text-white/90 leading-snug mb-4">
                Redefining Hospitality Technology.
              </h3>

              {/* --- NEW ADDITION: Company Description --- */}
              <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
                An emerging Indian technology startup dedicated to revolutionizing how hotels, resorts, and guesthouses operate with our unified, cloud-ready management platform.
              </p>


            </div>
          </motion.div>

          {/* RIGHT SIDE: Contact & HQ Details (Takes up 7 columns) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={itemVariants}
            className="lg:col-span-7 grid sm:grid-cols-2 gap-6"
          >
            {/* Headquarters Card */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/20 transition-colors group">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-5 group-hover:scale-110 transition-transform">
                <MapPin size={20} />
              </div>
              <h4 className="text-white font-semibold mb-3">Registered Office</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                C/o Rita Singh, Kali Devi Mirzapur Road,<br />
                Gopiganj, Sant Ravidas Nagar,<br />
                Gyanpur, Uttar Pradesh,<br />
                India – 221303
              </p>
            </div>

            {/* Contact Details Card */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/20 transition-colors flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-5 group-hover:scale-110 transition-transform">
                  <Globe size={20} />
                </div>
                <h4 className="text-white font-semibold mb-4">Get in Touch</h4>

                <div className="space-y-4">
                  <div

                    className="flex items-center gap-3 text-sm text-slate-400 hover:text-indigo-400 transition-colors cursor-default"
                  >
                    <Mail size={16} />
                    info@aaritaurahms.in

                  </div>

                  <a
                    href="https://aaritaurahms.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    <Globe size={16} />
                    aaritaurahms.in

                  </a>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* --- BOTTOM BAR (Copyright & Quick Links) --- */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-slate-500 text-sm text-center md:text-left">
            © {currentYear} AARITAURA PRIVATE LIMITED. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;