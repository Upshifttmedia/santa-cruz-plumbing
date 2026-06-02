"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  "Drain Cleaning",
  "Water Heater",
  "Leak Detection",
  "Pipe Repair",
  "Toilet / Faucet",
  "Emergency",
  "Other",
];

export default function ContactForm() {
  const [emergency, setEmergency] = useState<boolean | null>(null);
  const [bestTime, setBestTime] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
      emergency,
      bestTime,
    };
    console.log("Service request submitted:", data);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#111111]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[#4DD9C0] text-sm font-semibold tracking-widest uppercase mb-4">
            Contact
          </p>
          <h2 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            Request a Service Call
          </h2>
          <p className="text-white/50 text-lg">
            Fill out the form and we&apos;ll call you back within the hour.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-8 sm:p-10"
        >
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-[#3B82F6]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-syne font-bold text-2xl text-white mb-3">
                Request Received!
              </h3>
              <p className="text-white/50">
                We&apos;ll call you back within the hour. For emergencies, call{" "}
                <a href="tel:8313182960" className="text-[#3B82F6] hover:text-[#4DD9C0]">
                  (831) 318-2960
                </a>
                .
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-white/70 mb-2">
                  Full Name *
                </label>
                <input
                  name="name"
                  required
                  type="text"
                  placeholder="John Smith"
                  className="w-full bg-[#111111] border border-white/10 focus:border-[#3B82F6] rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none transition-colors duration-200"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-white/70 mb-2">
                  Phone Number *
                </label>
                <input
                  name="phone"
                  required
                  type="tel"
                  placeholder="(831) 555-0000"
                  className="w-full bg-[#111111] border border-white/10 focus:border-[#3B82F6] rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none transition-colors duration-200"
                />
              </div>

              {/* Service */}
              <div>
                <label className="block text-sm font-semibold text-white/70 mb-2">
                  Service Needed *
                </label>
                <select
                  name="service"
                  required
                  className="w-full bg-[#111111] border border-white/10 focus:border-[#3B82F6] rounded-xl px-4 py-3 text-white outline-none transition-colors duration-200 appearance-none cursor-pointer"
                >
                  <option value="" disabled selected>
                    Select a service...
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s} className="bg-[#111111]">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Emergency toggle */}
              <div>
                <label className="block text-sm font-semibold text-white/70 mb-3">
                  Is this an emergency?
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setEmergency(true)}
                    className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-all duration-200 ${
                      emergency === true
                        ? "bg-red-500/20 border-red-500 text-red-400"
                        : "border-white/10 text-white/50 hover:border-white/30"
                    }`}
                  >
                    🚨 Yes, Emergency
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmergency(false)}
                    className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-all duration-200 ${
                      emergency === false
                        ? "bg-[#3B82F6]/20 border-[#3B82F6] text-[#3B82F6]"
                        : "border-white/10 text-white/50 hover:border-white/30"
                    }`}
                  >
                    No, routine
                  </button>
                </div>
              </div>

              {/* Best time */}
              <div>
                <label className="block text-sm font-semibold text-white/70 mb-3">
                  Best Time to Call
                </label>
                <div className="flex gap-3">
                  {["Morning", "Afternoon", "Evening"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setBestTime(t)}
                      className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-all duration-200 ${
                        bestTime === t
                          ? "bg-[#4DD9C0]/10 border-[#4DD9C0] text-[#4DD9C0]"
                          : "border-white/10 text-white/50 hover:border-white/30"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold text-lg py-4 rounded-xl transition-all duration-200 shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] mt-2"
              >
                Request Service Call
              </button>

              <p className="text-center text-white/30 text-xs">
                Need immediate help?{" "}
                <a href="tel:8313182960" className="text-[#3B82F6] hover:text-[#4DD9C0]">
                  Call (831) 318-2960
                </a>
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
