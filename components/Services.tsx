"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" /><path d="M12 8v4l3 3" />
      </svg>
    ),
    title: "Drain Cleaning",
    desc: "Fast clog removal for sinks, showers, toilets & main lines.",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    alt: "Plumber clearing a drain",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" /><path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Water Heater Repair & Install",
    desc: "Tank and tankless systems — repair, replace, and install.",
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80",
    alt: "Water heater installation",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
    ),
    title: "Leak Detection",
    desc: "Advanced tools to find hidden leaks before they cause damage.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    alt: "Technician detecting a pipe leak",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Pipe Repair & Replacement",
    desc: "Cracked, corroded, or burst pipes repaired right the first time.",
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80",
    alt: "Pipe repair work",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22V12" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" /><path d="M12 2a5 5 0 0 1 5 5v5H7V7a5 5 0 0 1 5-5z" />
      </svg>
    ),
    title: "Toilet & Faucet Repair",
    desc: "Running toilets, dripping faucets — fixed fast, no mess.",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    alt: "Toilet and faucet repair",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: "Emergency Plumbing",
    desc: "24/7 rapid response — we're there when it matters most.",
    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80",
    alt: "Emergency plumbing response",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#4DD9C0] text-sm font-semibold tracking-widest uppercase mb-4">
            Services
          </p>
          <h2 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl text-white">
            What We Fix
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={card}
              className="group relative bg-[#111111] border border-white/5 hover:border-[#3B82F6]/50 rounded-2xl overflow-hidden transition-all duration-300 cursor-default"
            >
              {/* Photo strip at top */}
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={s.img}
                  alt={s.alt}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Dark gradient over photo so card content stays readable */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#111111]/20 to-[#111111]" />
                {/* Icon badge floating over photo */}
                <div className="absolute top-4 left-4 w-10 h-10 bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center text-[#3B82F6] group-hover:text-[#4DD9C0] transition-colors duration-300">
                  {s.icon}
                </div>
              </div>

              {/* Blue corner glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.06)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Text content */}
              <div className="px-6 pb-7 pt-4">
                <h3 className="font-syne font-bold text-lg text-white mb-1.5">
                  {s.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href="tel:8313182960"
            className="inline-flex items-center gap-3 bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            Call (831) 318-2960 Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
