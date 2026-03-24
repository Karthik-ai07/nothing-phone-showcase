"use client";
import { motion } from "framer-motion";

export default function DesignSection() {
  return (
    <section className="relative w-full bg-[#050505] text-white py-32 px-6 md:px-24 border-t border-white/10 z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        {/* Text Content */}
        <motion.div 
          className="flex-1 space-y-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl font-light tracking-tight">
            Designed on purpose.
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
            We believe in transparency. By removing the opaque barriers, we bring the engineering to the surface. It’s not just about what it does, it's about how it feels to interact with the raw components that power your life.
          </p>
          <ul className="space-y-4 text-neutral-300 font-light">
            <li className="flex items-center gap-4">
              <span className="w-1.5 h-1.5 bg-white rounded-full block"></span>
              Precision-engineered glass back.
            </li>
            <li className="flex items-center gap-4">
              <span className="w-1.5 h-1.5 bg-white rounded-full block"></span>
              Symmetrical bezels and aluminum frame.
            </li>
            <li className="flex items-center gap-4">
              <span className="w-1.5 h-1.5 bg-white rounded-full block"></span>
              The iconic Glyph Interface.
            </li>
          </ul>
        </motion.div>

        {/* Visual Element Placeholder (a sleek abstract glass/gradient card) */}
        <motion.div 
          className="flex-1 w-full aspect-square md:aspect-auto md:h-[600px] relative rounded-3xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          {/* A glassmorphism premium aesthetic placeholder if an image doesn't exist */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-3xl border border-white/10 rounded-3xl flex flex-col items-center justify-center p-8 text-center shadow-[0_0_50px_rgba(255,255,255,0.05)]">
            <motion.div 
              className="w-32 h-32 rounded-full mb-8 relative"
              animate={{ 
                boxShadow: ["0px 0px 0px rgba(255,255,255,0)", "0px 0px 80px rgba(255,255,255,0.4)", "0px 0px 0px rgba(255,255,255,0)"] 
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 border-[3px] border-white/30 rounded-full" />
              <div className="absolute inset-2 border-[1px] border-white/60 rounded-full" />
              <div className="absolute inset-6 border-[2px] border-white/20 rounded-full" />
            </motion.div>
            <h3 className="text-2xl font-light text-white tracking-widest uppercase">Glyph Interface</h3>
            <p className="text-neutral-500 mt-2 text-sm font-light uppercase tracking-widest">Actively listening.</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
