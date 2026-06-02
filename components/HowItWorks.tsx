"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Call or Chat",
    desc: "Reach us anytime, day or night. Our team picks up immediately — no hold music, no voicemail jail.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "We Come to You",
    desc: "A licensed tech arrives fast — we respect your time and show up when we say we will.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="10" r="3" />
        <path d="M12 2a8 8 0 0 0-8 8c0 5.4 7.05 11.5 7.35 11.76a1 1 0 0 0 1.3 0C12.95 21.5 20 15.4 20 10a8 8 0 0 0-8-8z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Problem Solved",
    desc: "Quality work, guaranteed. We don't leave until the job is done right and you're satisfied.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-[#4DD9C0] text-sm font-semibold tracking-widest uppercase mb-4">
            Process
          </p>
          <h2 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl text-white">
            Getting Help is Simple
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="hidden lg:block absolute top-[3.5rem] left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Number + icon circle */}
                <div className="relative inline-flex items-center justify-center mb-8">
                  <div className="w-20 h-20 bg-[#111111] border border-[#3B82F6]/30 rounded-2xl flex items-center justify-center text-[#3B82F6] shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                    {step.icon}
                  </div>
                  <span className="absolute -top-3 -right-3 w-7 h-7 bg-[#3B82F6] text-white text-xs font-bold rounded-full flex items-center justify-center font-syne">
                    {i + 1}
                  </span>
                </div>

                <h3 className="font-syne font-bold text-2xl text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-white/50 leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#4DD9C0] hover:text-white font-semibold transition-colors duration-200"
          >
            Request service now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
