'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDown, Instagram, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';
import { ABOUT_TEXT, WORK_INTRO } from '@/data/portfolio';
import Hero3D from '@/components/Hero3D';

// --- ANIMATION VARIANTS ---
const fadeIn = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

const revealText = {
  initial: { y: "100%" },
  animate: { y: "0%", transition: { duration: 0.7, ease: [0.33, 1, 0.68, 1] } }
};

export default function Home() {
  const containerRef = useRef(null);
  
  // Split title for animation
  const titleLetters = "ALTURA".split("");

  return (
    <main className="relative w-full bg-black overflow-hidden" ref={containerRef}>
      
      {/* --- HERO SECTION --- */}
      <section className="h-screen w-full flex flex-col justify-center items-center relative z-10 overflow-hidden px-4">
        
        <Hero3D />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-orange-900/10 blur-[80px] md:blur-[120px] rounded-full pointer-events-none z-10" />

        <div className="relative z-20 flex flex-col items-center w-full max-w-6xl text-center">
            
            {/* --- UPDATED: FLOATING WAVE TEXT ANIMATION --- */}
            <div className="flex items-center justify-center overflow-visible mb-2 md:mb-4 pt-10 cursor-default">
              {titleLetters.map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 100, filter: 'blur(10px)' }}
                  animate={{ 
                    opacity: 1, 
                    y: [0, -20, 0], // The continuous float loop
                    filter: 'blur(0px)'
                  }}
                  transition={{ 
                    // Entrance timing
                    opacity: { duration: 1, delay: index * 0.1 },
                    filter: { duration: 1, delay: index * 0.1 },
                    // Floating loop timing
                    y: {
                      duration: 4, // Slow, elegant float
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.15 // Creates the wave effect
                    }
                  }}
                  className="font-display font-black text-[18vw] md:text-[180px] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-600 drop-shadow-2xl inline-block origin-bottom"
                  style={{ textShadow: "0 20px 50px rgba(0,0,0,0.8)" }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            
            <div className="overflow-hidden w-full mb-6">
              <motion.h1 
                variants={revealText}
                initial="initial"
                animate="animate"
                className="font-display text-2xl sm:text-4xl md:text-6xl font-bold uppercase tracking-[0.2em] text-center text-orange-600 mix-blend-screen leading-tight"
              >
                Visual Storyteller
              </motion.h1>
            </div>

            {/* --- MOCK UP TEXT --- */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="max-w-lg mx-auto text-neutral-400 font-manrope text-sm md:text-lg leading-relaxed px-6"
            >
              Bridging the gap between imagination and reality through the lens of modern cinema. capturing the unseen rhythms of life.
            </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-8 md:bottom-12 flex flex-col items-center gap-2 text-neutral-500 z-20"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em]">Explore</span>
          <ArrowDown className="animate-bounce w-4 h-4" />
        </motion.div>
      </section>

      {/* --- SERVICES MARQUEE --- */}
      <div className="w-full py-6 md:py-8 bg-neutral-900/30 border-y border-white/5 backdrop-blur-sm relative z-20 overflow-hidden">
        <div className="absolute inset-0 z-30 pointer-events-none bg-gradient-to-r from-black via-transparent to-black w-full h-full" />
        <div className="flex whitespace-nowrap animate-marquee relative z-10">
          <MarqueeItem text="CREATIVE DIRECTION" />
          <MarqueeItem text="VIDEO EDITING" />
          <MarqueeItem text="COLOR GRADING" />
          <MarqueeItem text="CINEMATOGRAPHY" />
          <MarqueeItem text="BRAND STORYTELLING" />
          <MarqueeItem text="CREATIVE DIRECTION" />
          <MarqueeItem text="VIDEO EDITING" />
          <MarqueeItem text="COLOR GRADING" />
        </div>
      </div>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="min-h-screen flex items-center justify-center py-16 px-6 md:py-24 md:px-20 relative z-10">
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
          
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="md:col-span-7 space-y-8 md:space-y-10 order-2 md:order-1"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-4">
              <span className="h-[1px] w-8 md:w-12 bg-orange-600"></span>
              <span className="text-orange-600 uppercase tracking-widest text-xs md:text-sm font-bold">The Vision</span>
            </motion.div>

            <motion.h2 variants={fadeIn} className="font-display text-3xl sm:text-4xl md:text-6xl text-white leading-tight">
              Crafting visuals that <br/>
              <span className="text-neutral-500 italic">linger in the mind.</span>
            </motion.h2>

            <div className="space-y-6 text-neutral-300 font-light text-base md:text-xl leading-relaxed font-manrope">
              {ABOUT_TEXT.split('\n\n').map((paragraph, index) => (
                <motion.p variants={fadeIn} key={index} className="opacity-90 hover:opacity-100 transition-opacity duration-300">
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div variants={fadeIn}>
              <a href="#work" className="inline-flex items-center gap-2 border-b border-orange-600 pb-1 text-white hover:text-orange-500 transition-colors uppercase tracking-widest text-xs md:text-sm">
                View Selected Works <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 1 }}
             className="md:col-span-5 relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-white/10 group order-1 md:order-2"
          >
            <div className="absolute inset-0 bg-orange-600/10 z-10 mix-blend-overlay" />
            
            <img 
              src="/altura4.jpg" 
              alt="About Altura"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-110"
            />
          </motion.div>
        </div>
      </section>

      {/* --- WORK SECTION --- */}
      <section id="work" className="py-20 md:py-32 px-4 md:px-12 bg-neutral-950 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto mb-16 md:mb-24">
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 border-b border-white/10 pb-8"
           >
             <div>
               <span className="text-orange-600 uppercase tracking-widest text-xs md:text-sm font-bold mb-2 block">Portfolio</span>
               <h2 className="font-display text-4xl md:text-7xl text-white">Aafro Shots</h2>
             </div>
             <p className="max-w-md text-neutral-400 text-sm md:text-base leading-relaxed text-left">
               {WORK_INTRO.description.slice(0, 200)}...
             </p>
           </motion.div>
        </div>

        {/* MIXED GALLERY (2 VIDEOS, 2 IMAGES) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 auto-rows-[300px] md:auto-rows-[450px]">
          {/* Video 1: Commercial */}
          <GalleryItem type="video" src="/altura1.mp4" title="The Introduction" category="Commercial" className="md:col-span-2 md:row-span-2" />
          
          {/* Picture 1: Lifestyle (Tall) */}
          <GalleryItem type="image" src="/altura5.jpg" title="Urban Soul" category="Lifestyle" className="md:col-span-1 md:row-span-2" />
          
          {/* Video 2: Short Film/Lifestyle */}
          <GalleryItem type="video" src="/altura7.mp4" title="Night Life" category="Film" className="md:col-span-2 md:row-span-1" />
          
          {/* Picture 2: Fashion (Square) */}
          <GalleryItem type="image" src="/altura4.jpg" title="Perspective" category="Fashion" className="md:col-span-1 md:row-span-1" />
        </div>
      </section>

      {/* --- FOOTER --- */}
      <Footer />
    </main>
  );
}

// --- SUBCOMPONENTS ---

function MarqueeItem({ text }) {
  return (
    <div className="flex items-center mx-4 md:mx-8">
      <span className="text-3xl md:text-5xl font-display font-bold text-transparent stroke-text opacity-30 tracking-wide">
        {text}
      </span>
      <span className="ml-8 md:ml-16 w-2 h-2 md:w-3 md:h-3 bg-orange-600 rounded-full opacity-50"></span>
    </div>
  );
}

function GalleryItem({ type, src, className, title, category }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`relative group overflow-hidden rounded-xl bg-neutral-900 border border-white/5 ${className}`}
    >
      <div className="absolute inset-0 z-10 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
      
      {type === 'image' ? (
         <img 
           src={src} 
           alt={title}
           className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-in-out"
         />
      ) : (
        <video 
          src={src} 
          muted 
          autoPlay 
          loop 
          playsInline 
          className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-in-out"
        />
      )}
      
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-8 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
        <span className="text-orange-500 text-[10px] md:text-xs tracking-widest uppercase font-bold md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-300 delay-75">{category}</span>
        <div className="flex justify-between items-center mt-2 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-300 delay-100">
          <h3 className="text-xl md:text-2xl font-display text-white">{title}</h3>
          <div className="hidden md:block bg-white/20 backdrop-blur-md p-2 rounded-full">
            <ArrowUpRight className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="relative bg-black pt-20 pb-12 px-6 md:px-12 md:pt-32 border-t border-white/10 overflow-hidden">
       <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-neutral-900 to-transparent pointer-events-none" />
       
       <div className="max-w-7xl mx-auto relative z-10">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-24">
           <div>
             <h3 className="text-orange-600 uppercase tracking-widest text-xs md:text-sm font-bold mb-6 md:mb-8">Get in Touch</h3>
             <h2 className="font-display text-4xl sm:text-5xl md:text-8xl font-bold text-white leading-none mb-6 md:mb-8">
               LET'S CREATE<br />TOGETHER.
             </h2>
             <a href="mailto:contact@altura.com" className="inline-block text-xl md:text-3xl text-neutral-400 hover:text-white transition-colors border-b border-neutral-700 hover:border-white pb-2 break-all">
               contact@altura.com
             </a>
           </div>

           <div className="flex flex-col justify-start md:justify-between md:items-end">
             <div className="flex gap-6 md:gap-8 mb-8 md:mb-12">
                <SocialLink href="#" icon={<Instagram className="w-5 h-5 md:w-6 md:h-6" />} label="Instagram" />
                <SocialLink href="#" icon={<Twitter className="w-5 h-5 md:w-6 md:h-6" />} label="Twitter" />
                <SocialLink href="#" icon={<Linkedin className="w-5 h-5 md:w-6 md:h-6" />} label="LinkedIn" />
             </div>
             
             <ul className="text-left md:text-right space-y-4 text-base md:text-lg text-neutral-400 font-manrope">
               <li><a href="#" className="hover:text-orange-500 transition-colors">Home</a></li>
               <li><a href="#about" className="hover:text-orange-500 transition-colors">About</a></li>
               <li><a href="#work" className="hover:text-orange-500 transition-colors">Aafro Shots</a></li>
             </ul>
           </div>
         </div>

         <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-8 border-t border-white/10 text-neutral-600 text-xs md:text-sm font-bold tracking-wider uppercase">
           <p className="mb-4 md:mb-0">© {new Date().getFullYear()} Altura. All Rights Reserved.</p>
           <p className="flex items-center gap-2">
             Designed with <span className="text-orange-600">♥</span> for Creatives
           </p>
         </div>
       </div>

       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 opacity-[0.03] pointer-events-none">
          <h1 className="text-[25vw] font-display font-black text-white leading-none">ALTURA</h1>
       </div>
    </footer>
  );
}

function SocialLink({ href, icon, label }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 group"
      aria-label={label}
    >
      <div className="group-hover:scale-110 transition-transform">
        {icon}
      </div>
    </a>
  );
}