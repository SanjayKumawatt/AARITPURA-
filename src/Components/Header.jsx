import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';

import logo from "../assets/logo.png"

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Handle scroll effect for navbar background
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { title: 'Home', path: '/' },
        { title: 'About Us', path: '/about-us' },
        { title: 'Products & Solutions', path: '/products' },
        { title: 'Features & Capabilities', path: '/features' },
        { title: 'Pricing', path: '/pricing' },
        { title: 'Our Team', path: '/team' },
    ];

    // Animation variants for mobile menu items
    const itemVariants = {
        closed: { opacity: 0, x: -20 },
        open: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1 } }),
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isOpen
                ? 'bg-slate-950/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]'
                : 'bg-transparent py-2'
                }`}
        >
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* --- LOGO SECTION --- */}
                    <div className=" flex gap-2 items-center ">

                        <Link to="/" className="flex flex-col group">
                        <img src={logo} className='h-13' alt="" />
                        
                            {/* <motion.span
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="text-2xl md:text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 group-hover:to-blue-400 transition-all duration-500"
                            >
                                AARITAURA
                            </motion.span>
                            <span className="text-[0.6rem] md:text-xs font-medium text-slate-400 tracking-[0.2em] uppercase pl-0.5">
                                Private Limited
                            </span> */}
                        </Link>
                    </div>

                    {/* --- DESKTOP NAVIGATION (Visible on extra large screens) --- */}
                    {/* Note: Using xl:flex because the link titles are long */}
                    <nav className="hidden xl:flex items-center space-x-1 rounded-full p-1.5 bg-white/5 border border-white/5 backdrop-blur-sm">
                        {navLinks.map((link, index) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={index}
                                    to={link.path}
                                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                                        }`}
                                >
                                    {/* The text itself */}
                                    <span className="relative z-10">{link.title}</span>

                                    {/* Active state glowing pill background */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-active-pill"
                                            className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-indigo-600/80 rounded-full shadow-[0_0_20px_rgba(79,70,229,0.4)]"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}

                                    {/* Hover state subtle highlight */}
                                    {!isActive && (
                                        <div className="absolute inset-0 rounded-full bg-white/0 transition-all duration-300 hover:bg-white/10" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* --- RIGHT ACTION BUTTON (Desktop) --- */}
                    <div className="hidden xl:block">
                        <motion.button
                            whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(99, 102, 241, 0.6)" }}
                            whileTap={{ scale: 0.98 }}
                            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold tracking-wide shadow-lg shadow-indigo-500/30 overflow-hidden transition-all"
                        >
                            <Link to={"/contact"} className="relative z-10 flex items-center">
                                Contact Us <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.button>
                    </div>

                    {/* --- MOBILE MENU TOGGLE --- */}
                    <div className="xl:hidden flex items-center">
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
                        >
                            {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* --- MOBILE NAVIGATION DRAWER --- */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                        className="xl:hidden absolute top-[80px] left-0 right-0 bg-slate-950/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden shadow-2xl"
                        style={{ height: 'calc(100vh - 80px)' }} // Full height minus header
                    >
                        <div className="px-4 pt-8 pb-6 space-y-2 flex flex-col h-full overflow-y-auto">
                            {navLinks.map((link, index) => {
                                const isActive = location.pathname === link.path;
                                return (
                                    <motion.div
                                        key={index}
                                        custom={index}
                                        variants={itemVariants}
                                        initial="closed"
                                        animate="open"
                                    >
                                        <Link
                                            to={link.path}
                                            onClick={() => setIsOpen(false)}
                                            className={`group flex items-center justify-between px-4 py-4 rounded-xl text-lg font-medium transition-all duration-300 border border-transparent ${isActive
                                                ? 'bg-white/10 text-white border-white/10 shadow-[inset_0_0_15px_rgba(255,255,255,0.05)]'
                                                : 'text-slate-400 hover:bg-white/5 hover:text-white hover:pl-6'
                                                }`}
                                        >
                                            {link.title}
                                            <ChevronRight size={20} className={`opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'opacity-100' : ''}`} />
                                        </Link>
                                    </motion.div>
                                );
                            })}

                            {/* Mobile CTA Button */}
                            <motion.div
                                variants={itemVariants}
                                custom={navLinks.length}
                                initial="closed"
                                animate="open"
                                className="pt-6 mt-auto pb-12"
                            >
                                <Link to={"/contact"} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 rounded-xl text-lg font-bold shadow-lg shadow-indigo-500/20 active:scale-95 transition-transform">
                                    Contact Us
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;