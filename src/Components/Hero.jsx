import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

// Create a motion-enabled Link component
const MotionLink = motion(Link);

const Hero = () => {
    // Framer Motion variants for staggered animations
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-slate-950">

            {/* --- BACKGROUND IMAGE & OVERLAY --- */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                // Yahan aap apni pasand ki koi bhi image link daal sakte ho
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop')` }}
            />
            {/* Dark overlay taaki text clear dikhe aur tech vibe bani rahe */}
            <div className="absolute inset-0 z-0 bg-slate-950/85" />

            {/* --- BACKGROUND AURORA GLOW EFFECTS --- */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none z-0" />
            <div className="absolute top-1/3 left-1/4 w-[40vw] h-[40vh] bg-indigo-600/20 blur-[100px] rounded-full pointer-events-none z-0" />
            <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vh] bg-purple-600/20 blur-[100px] rounded-full pointer-events-none z-0" />

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center"
                >

                    {/* Headline - Width adjusted for better look */}
                    <motion.h1
                        variants={itemVariants}
                        className="max-w-4xl mx-auto text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]"
                    >
                        Smarter Hotel Management <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
                            Starts Here
                        </span>
                    </motion.h1>

                    {/* Sub-headline & Body Text - Grouped and width adjusted */}
                    <motion.div variants={itemVariants} className="space-y-6 mb-12 max-w-3xl mx-auto">
                        <p className="font-semibold text-white/95 text-xl md:text-2xl leading-snug">
                            End-to-end hotel management software built for modern hospitality businesses across India.
                        </p>

                        <p className="text-base md:text-lg leading-relaxed text-slate-300">
                            <strong className="text-slate-100 font-semibold">AARITAURA PRIVATE LIMITED</strong> is an emerging Indian technology startup dedicated to revolutionizing the way hotels, resorts, guesthouses, and hospitality businesses operate. Our cloud-ready hotel management solutions are engineered to simplify day-to-day operations, enhance guest experiences, and empower hospitality owners with real-time insights - all from a single, unified platform.
                        </p>
                    </motion.div>

                    {/* Call to Action Buttons (Now Clickable Links) */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
                    >
                        {/* Primary CTA Link */}
                        <MotionLink
                            to="/contact" // Aap apne hisaab se route change kar lena
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(99, 102, 241, 0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-bold shadow-lg shadow-indigo-500/25 transition-all"
                        >
                            Request a Free Demo
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </MotionLink>

                        {/* Secondary CTA Link */}
                        <MotionLink
                            to="/products" // Aap apne hisaab se route change kar lena
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                            whileTap={{ scale: 0.95 }}
                            className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white text-lg font-medium backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/20"
                        >
                            <Play size={20} className="text-indigo-400 group-hover:text-indigo-300 transition-colors" fill="currentColor" fillOpacity={0.2} />
                            Explore Our Solutions
                        </MotionLink>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

export default Hero;