"use client";

const areas = ["Scotts Valley", "Santa Cruz", "Capitola", "Aptos", "Ben Lomond", "Boulder Creek", "Felton", "Live Oak"];

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#3B82F6] rounded-lg flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              </div>
              <span className="font-syne font-bold text-lg text-white">
                Santa Cruz Plumbing
              </span>
            </div>
            <p className="text-white/40 text-sm mb-5">
              Fast. Reliable. Local.
            </p>
            <a
              href="tel:8313182960"
              className="flex items-center gap-2 text-[#3B82F6] hover:text-[#4DD9C0] font-semibold transition-colors duration-200 mb-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              (831) 318-2960
            </a>
            <p className="text-white/30 text-xs mt-4">CA License #XXXXXXX</p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-syne font-bold text-white mb-5">Hours</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li className="flex justify-between gap-8">
                <span>Mon – Fri</span>
                <span>7:00 AM – 6:00 PM</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Saturday</span>
                <span>8:00 AM – 2:00 PM</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Emergencies</span>
                <span className="text-[#4DD9C0]">24 / 7</span>
              </li>
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h4 className="font-syne font-bold text-white mb-5">Service Areas</h4>
            <div className="flex flex-wrap gap-2">
              {areas.map((a) => (
                <span
                  key={a}
                  className="text-white/50 text-xs bg-white/5 px-3 py-1 rounded-full"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-sm">© 2026 Santa Cruz Plumbing. All rights reserved.</p>
          <p className="text-white/20 text-xs">
            Powered by{" "}
            <a
              href="https://upshiftt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/40 transition-colors"
            >
              Upshiftt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
