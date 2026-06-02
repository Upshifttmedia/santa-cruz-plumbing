"use client";

import { motion } from "framer-motion";

const areas = [
  "Scotts Valley",
  "Santa Cruz",
  "Capitola",
  "Aptos",
  "Ben Lomond",
  "Boulder Creek",
  "Felton",
  "Live Oak",
];

export default function ServiceArea() {
  return (
    <section id="service-area" className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Dot pattern background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #4DD9C0 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#4DD9C0] text-sm font-semibold tracking-widest uppercase mb-4">
            Coverage
          </p>
          <h2 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            Proudly Serving the Santa Cruz Area
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            We&apos;re local — quick to arrive wherever you are in the region.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {areas.map((area, i) => (
            <motion.div
              key={area}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group bg-[#0A0A0A] border border-white/5 hover:border-[#4DD9C0]/40 rounded-xl px-4 py-4 text-center transition-all duration-200"
            >
              <span className="inline-block w-2 h-2 bg-[#4DD9C0] rounded-full mb-3 group-hover:scale-125 transition-transform duration-200" />
              <p className="text-white font-semibold text-sm">{area}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-white/30 text-sm mt-10"
        >
          Don&apos;t see your city? Call us — we likely serve your area.{" "}
          <a href="tel:8313182960" className="text-[#3B82F6] hover:text-[#4DD9C0] transition-colors">
            (831) 318-2960
          </a>
        </motion.p>
      </div>
    </section>
  );
}
