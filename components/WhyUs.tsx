"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    label: "Licensed & Insured",
    detail: "CA State Licensed plumbers on every job",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    label: "Free Estimates",
    detail: "No obligation quotes — always upfront pricing",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: "24/7 Emergency Response",
    detail: "We answer every call — nights, weekends, holidays",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    label: "Local Scotts Valley Business",
    detail: "Your neighbors — invested in this community",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 bg-[#111111] overflow-hidden">

      {/* Full-bleed background photo with heavy dark overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80"
          alt="Licensed plumber working on pipes"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay — preserves dark section feel */}
        <div className="absolute inset-0 bg-[#111111]/90" />
        {/* Subtle blue-tinted vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(59,130,246,0.08)_0%,transparent_60%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#4DD9C0] text-sm font-semibold tracking-widest uppercase mb-4">
            Why Us
          </p>
          <h2 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl text-white">
            Why Homeowners Trust Us
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/8 rounded-2xl p-8 text-center group hover:border-[#3B82F6]/30 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.05)_0%,transparent_70%)]" />
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3B82F6]/10 rounded-2xl text-[#3B82F6] mb-6 group-hover:bg-[#3B82F6]/20 transition-colors duration-300">
                  {s.icon}
                </div>
                <h3 className="font-syne font-bold text-xl text-white mb-3">{s.label}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
