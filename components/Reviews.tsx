"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const reviews = [
  {
    name: "Maria T.",
    location: "Scotts Valley, CA",
    text: "Had a burst pipe at 11pm on a Sunday — called Santa Cruz Plumbing and a tech was at my door within 45 minutes. Professional, clean, and got it fixed fast. Couldn't be more grateful. These guys are the real deal.",
    rating: 5,
    service: "Emergency Pipe Repair",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    avatarAlt: "Maria T. profile photo",
  },
  {
    name: "James R.",
    location: "Santa Cruz, CA",
    text: "My water heater completely died. They came out the next morning, gave me a fair quote, and had a new tankless unit installed by afternoon. No surprises on the bill, and everything works perfectly. Highly recommend.",
    rating: 5,
    service: "Water Heater Installation",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    avatarAlt: "James R. profile photo",
  },
  {
    name: "Linda K.",
    location: "Aptos, CA",
    text: "We'd been dealing with a slow drain in our master bathroom for months. One visit and it's completely clear. The technician was polite, explained exactly what he was doing, and cleaned up after himself. 10/10.",
    rating: 5,
    service: "Drain Cleaning",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    avatarAlt: "Linda K. profile photo",
  },
];

function Stars() {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#4DD9C0] text-sm font-semibold tracking-widest uppercase mb-4">
            Reviews
          </p>
          <h2 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl text-white">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative bg-[#111111] border border-white/5 rounded-2xl p-8 group hover:border-[#FBBF24]/20 transition-all duration-300"
            >
              {/* Gold glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.05)_0%,transparent_70%)]" />

              <div className="relative">
                <Stars />

                <p className="text-white/70 text-sm leading-relaxed mt-5 mb-6">
                  &ldquo;{r.text}&rdquo;
                </p>

                {/* Reviewer row with avatar */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/10 flex-shrink-0">
                      <Image
                        src={r.avatar}
                        alt={r.avatarAlt}
                        fill
                        className="object-cover object-center"
                        sizes="40px"
                      />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{r.name}</p>
                      <p className="text-white/40 text-xs">{r.location}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#4DD9C0] bg-[#4DD9C0]/10 px-2 py-1 rounded-full whitespace-nowrap">
                    {r.service}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
