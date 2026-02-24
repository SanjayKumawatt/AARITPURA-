import React from 'react';
import { motion } from 'framer-motion';
import { Users, Briefcase, Mail, ArrowUpRight } from 'lucide-react';

const Team = () => {
  // --- Animation Variants ---
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // --- Team Data (Strictly Text Only) ---
  const teamMembers = [
    {
      name: "Priya Sharma",
      role: "Co-Founder & Chief Executive Officer",
      bio: "Priya leads AARITAURA with a vision to make enterprise-grade hospitality technology accessible to every hotel in India. With over a decade of experience in the SaaS industry and a deep understanding of the Indian hospitality market, she drives the company's overall strategy, product direction, and growth initiatives. Priya is passionate about building technology that genuinely improves lives - both for hotel owners and the guests they serve."
    },
    {
      name: "Arjun Verma",
      role: "Co-Founder & Chief Technology Officer",
      bio: "Arjun is the technical architect behind the AARITAURA platform. With a strong background in full-stack software development, cloud infrastructure, and systems design, he oversees all engineering functions - from product development and quality assurance to platform reliability and security. Arjun believes that technology built for the hospitality sector must be as resilient and dependable as the properties it serves."
    },
    {
      name: "Neha Tiwari",
      role: "Head of Product Management",
      bio: "Neha bridges the gap between user needs and technical execution. With hands-on experience in hotel operations and product design, she leads the product team in defining features, mapping user journeys, and ensuring the HMS platform solves real-world problems. Neha's deep empathy for hoteliers informs every product decision at AARITAURA."
    },
    {
      name: "Rohit Keshari",
      role: "Head of Sales & Business Development",
      bio: "Rohit is responsible for growing AARITAURA's market presence across India. With a background in B2B SaaS sales and the hospitality sector, he builds relationships with hotel groups, independent properties, and industry associations. He leads the sales strategy, partner program, and go-to-market execution - with a focus on delivering genuine value to every client."
    },
    {
      name: "Ankita Dubey",
      role: "Head of Customer Success",
      bio: "Ankita ensures that every AARITAURA client achieves maximum value from the platform. She leads the onboarding, training, and support teams - designing processes that make software adoption smooth and sustainable. With a background in hotel management, she understands the operational realities of hospitality and brings that empathy to every client interaction."
    },
    {
      name: "Saurabh Pandey",
      role: "Lead Software Engineer",
      bio: "Saurabh is a senior member of AARITAURA's engineering team, specializing in backend systems, database architecture, and API development. He plays a key role in building the core HMS engine, ensuring the platform is performant, secure, and scalable. Saurabh is deeply committed to clean code and engineering excellence."
    },
    {
      name: "Divya Yadav",
      role: "UX Designer & Frontend Developer",
      bio: "Divya is responsible for the user experience and visual design of the AARITAURA platform. She combines a user-research driven design methodology with front-end development expertise to create interfaces that are clean, intuitive, and accessible - even for users with limited technology exposure. Her work ensures that staff at any level can use the system confidently from day one."
    }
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
        
        <motion.div initial="hidden" animate="visible" variants={fadeUpVariant} className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6 backdrop-blur-sm">
            <Users size={16} /> Our Team
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            The People Behind <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              AARITAURA
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            AARITAURA PRIVATE LIMITED is powered by a team of dedicated professionals who combine deep expertise in software engineering, hospitality operations, product management, and customer success. We are united by a shared belief that technology can - and should - transform the hospitality industry for the better.
          </p>
        </motion.div>
      </section>

      {/* --- 2. TEAM MEMBERS GRID --- */}
      <section className="relative py-12 pb-24 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={staggerContainer}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8"
        >
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index} 
              variants={fadeUpVariant}
              className={`group flex flex-col p-6 lg:p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 ${index < 2 ? 'xl:col-span-1' : ''}`}
            >
              {/* Header Container (No Image) */}
              <div className="mb-6 border-b border-white/10 pb-4">
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">{member.name}</h3>
                <p className="text-indigo-400 font-medium text-sm leading-snug">{member.role}</p>
              </div>
              
              {/* Bio */}
              <div className="flex-grow">
                <p className="text-slate-400 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- 3. CAREERS / JOIN OUR TEAM BANNER --- */}
      <section className="py-24 relative z-10 overflow-hidden bg-[#0a0f16] border-t border-white/5">
        <div className="absolute bottom-0 right-1/4 w-[40vw] h-[40vh] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-[30vw] h-[30vh] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="relative p-10 md:p-14 rounded-[2.5rem] bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/10 backdrop-blur-md overflow-hidden text-center shadow-2xl"
          >
            {/* Decorative Top Line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
            
            <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-8">
              <Briefcase size={32} />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Join Our Team</h2>
              <p className="text-lg text-slate-300 mb-10 leading-relaxed">
                AARITAURA is growing and we are always looking for talented individuals who are passionate about technology, hospitality, and building meaningful products. We offer a collaborative work culture, opportunities for rapid growth, and the unique satisfaction of working on a product that makes a real difference.
              </p>
              

            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Team;