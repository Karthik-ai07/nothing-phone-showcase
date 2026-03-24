"use client";
import { motion } from "framer-motion";

const specs = [
  {
    title: "Display",
    value: "6.55” OLED",
    desc: "120Hz adaptive refresh rate, HDR10+, 10-bit color, 1200 nits peak brightness.",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    title: "Camera",
    value: "50 MP Dual",
    desc: "Main: Sony IMX890, OIS. Ultra-wide: Samsung JN1, 114° FOV.",
    colSpan: "col-span-1",
  },
  {
    title: "Processor",
    value: "Snapdragon® 8+ Gen 1",
    desc: "Custom-tuned for Nothing. 18GB RAM, up to 512GB ROM.",
    colSpan: "col-span-1",
  },
  {
    title: "Battery",
    value: "4700 mAh",
    desc: "45W PD charging. 100% in 55 mins. 15W Qi wireless charging.",
    colSpan: "col-span-1 md:col-span-2",
  },
];

export default function SpecsSection() {
  return (
    <section className="relative w-full bg-[#050505] text-white py-32 px-6 md:px-24 z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="mb-16 md:mb-24 text-center md:text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6">
            Pure performance.
          </h2>
          <p className="text-xl text-neutral-400 font-light max-w-2xl">
            Stripped down to exactly what you need. Powerful, efficient, and deeply integrated with Nothing OS.
          </p>
        </motion.div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specs.map((spec, index) => (
            <motion.div
              key={spec.title}
              className={`p-8 md:p-12 rounded-[2rem] bg-[#0c0c0c] border border-white/5 hover:bg-[#111] transition-colors ${spec.colSpan} flex flex-col justify-between`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div>
                <h3 className="text-neutral-500 uppercase tracking-widest text-xs font-medium mb-6">
                  {spec.title}
                </h3>
                <p className="text-4xl md:text-5xl font-light tracking-tight text-white mb-4">
                  {spec.value}
                </p>
              </div>
              <p className="text-neutral-400 font-light text-sm md:text-base leading-relaxed mt-12">
                {spec.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing CTA or bottom buffer */}
        <motion.div 
          className="mt-32 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <h2 className="text-2xl md:text-4xl font-light mb-8">Ready to see clear?</h2>
          <button className="px-10 py-4 bg-white text-black rounded-full font-medium tracking-wide hover:scale-105 transition-transform">
            Buy Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
