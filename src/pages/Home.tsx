// pages/Home.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MapView } from "../components/MapView";
import { CycleCard } from "../components/CycleCard";
import { mockCycles } from "../data";

const fadeInUp = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4 },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export function Home() {
  const [showFullMap, setShowFullMap] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const heroTranslate = Math.min(scrollY / 12, 24);
  const heroOpacity = Math.max(1 - scrollY / 600, 0.75);

  return (
    <main className="flex flex-col bg-[#FCF6D9] text-slate-900">
      {/* SPLINE 3D HERO SECTION - Full Viewport */}
      <section className="relative w-full min-h-screen bg-gradient-to-b from-[#FCF6D9] via-[#DDBA7D]/20 to-[#FCF6D9] overflow-hidden">
        {/* Smooth gradient overlay at top */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#FCF6D9] via-[#FCF6D9]/50 to-transparent z-10 pointer-events-none" />

        {/* Spline 3D iframe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-screen overflow-hidden"
        >
          <iframe
            src="https://my.spline.design/r4xbot-GTS1fWXl1y2qAM0dxRsQPp7P/"
            frameBorder="0"
            width="100%"
            height="100%"
            className="w-full h-full absolute top-0 left-0"
            style={{
              transform: "scale(1.05) translateY(-3%)",
              minHeight: "110vh",
            }}
            title="ShareMyCycle 3D Animation"
            allowFullScreen
          />
        </motion.div>

        {/* Smooth fade-out overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FCF6D9] via-[#FCF6D9]/80 to-transparent z-20 pointer-events-none" />
      </section>

      {/* HERO CONTENT SECTION */}
      <section className="bg-[#FCF6D9]">
        <motion.div
          className="max-w-6xl mx-auto px-4 py-16 lg:py-20 text-center"
          style={{
            transform: `translateY(${heroTranslate}px)`,
            opacity: heroOpacity,
            transition: "transform 150ms ease-out, opacity 150ms ease-out",
          }}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.p
            variants={fadeInUp}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium tracking-[0.18em] uppercase text-[#364FAB] border border-[#364FAB]/40 shadow-sm mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-[#93BC25]" />
            Free University Bike Sharing
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-slate-900 mb-6"
          >
            Ride Free,
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#364FAB] via-[#93BC25] to-[#364FAB]">
              Earn Points, Save Planet
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="max-w-3xl mx-auto text-lg md:text-xl text-slate-700 mb-8"
          >
            RTU's revolutionary bike-sharing program. Use university bikes absolutely free for 20 days, 
            earn points for every kilometer, and redeem them for campus perks, merchandise, and free events.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-[#364FAB] to-[#93BC25]"
            >
              Get Started
              <span className="text-sm font-normal">→</span>
            </Link>
            <button
              type="button"
              onClick={() => setShowFullMap(true)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#364FAB]/50 bg-white px-8 py-4 text-base font-semibold text-slate-900 hover:bg-[#FCF6D9] transition-all"
            >
              View Bike Map
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="bg-[#FCF6D9] py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#364FAB] mb-4">
              Simple Process
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-700 max-w-2xl mx-auto">
              Start riding in three simple steps. No payment required for 20 days.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[#364FAB]/30 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#364FAB] to-[#93BC25] flex items-center justify-center text-2xl font-bold text-white">
                1
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Scan QR Code
              </h3>
              <p className="text-slate-600">
                Find a bike on campus, scan its QR code with your university account to unlock it instantly.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[#93BC25]/30 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#93BC25] to-[#364FAB] flex items-center justify-center text-2xl font-bold text-white">
                2
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Enter Destination
              </h3>
              <p className="text-slate-600">
                Input where you're going. See estimated points you'll earn and CO₂ you'll save before starting.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[#DDBA7D]/30 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#DDBA7D] to-[#93BC25] flex items-center justify-center text-2xl font-bold text-white">
                3
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Ride & Earn Points
              </h3>
              <p className="text-slate-600">
                Enjoy your ride! Track your journey on the map and automatically earn points based on distance.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* POINTS SYSTEM SECTION */}
      <section className="bg-gradient-to-br from-[#364FAB]/10 to-[#93BC25]/10 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#364FAB] mb-4">
              Rewards Program
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Earn Points, Get Rewards
            </h2>
            <p className="text-lg text-slate-700 max-w-2xl mx-auto">
              During your free 20-day period, accumulate points with every ride. 
              The more you cycle, the more you earn!
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8 mb-12"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[#364FAB]/30"
            >
              <h3 className="text-2xl font-bold text-[#364FAB] mb-6">
                Points Formula
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-slate-700">1 km</span>
                  <span className="font-semibold text-[#364FAB]">1.0 points</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-slate-700">2 km</span>
                  <span className="font-semibold text-[#93BC25]">1.0 + 0.1 = 1.1 points</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-slate-700">3 km</span>
                  <span className="font-semibold text-[#364FAB]">1.1 + 0.2 = 1.3 points</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-slate-700">4 km</span>
                  <span className="font-semibold text-[#93BC25]">1.3 + 0.3 = 1.6 points</span>
                </div>
                <div className="bg-gradient-to-r from-[#364FAB]/10 to-[#93BC25]/10 rounded-xl p-4 mt-4">
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold">Bonus:</span> Points multiply as you ride longer distances!
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[#93BC25]/30"
            >
              <h3 className="text-2xl font-bold text-[#93BC25] mb-6">
                Redeem Rewards
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 pb-3 border-b border-slate-200">
                  <span className="text-2xl">🍕</span>
                  <div>
                    <div className="font-semibold text-slate-900">Vending Machine Credits</div>
                    <p className="text-sm text-slate-600">Get free snacks and drinks</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b border-slate-200">
                  <span className="text-2xl">👕</span>
                  <div>
                    <div className="font-semibold text-slate-900">University Merchandise</div>
                    <p className="text-sm text-slate-600">Exclusive RTU gear and apparel</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b border-slate-200">
                  <span className="text-2xl">🎉</span>
                  <div>
                    <div className="font-semibold text-slate-900">Free Event Tickets</div>
                    <p className="text-sm text-slate-600">Access to university events and activities</p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-[#93BC25]/10 to-[#364FAB]/10 rounded-xl p-4 mt-4">
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold">After 20 days:</span> Spend your earned points anytime!
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* IMPACT SECTION - REMOVED FAKE STATS */}
      <section className="bg-[#FCF6D9] py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#364FAB] mb-4">
              Environmental Impact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Make Every Ride Count
            </h2>
            <p className="text-lg text-slate-700 max-w-2xl mx-auto">
              Join the movement towards sustainable transportation. Every kilometer you cycle helps reduce carbon emissions and promotes a healthier campus environment.
            </p>
          </motion.div>

          <motion.div
            className="max-w-3xl mx-auto bg-gradient-to-br from-[#364FAB]/10 to-[#93BC25]/10 rounded-3xl p-8 border border-[#364FAB]/30"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl mb-3">🌍</div>
                <p className="text-sm font-semibold text-slate-900 mb-1">Eco-Friendly</p>
                <p className="text-xs text-slate-600">Zero emissions transportation</p>
              </div>
              <div>
                <div className="text-4xl mb-3">💪</div>
                <p className="text-sm font-semibold text-slate-900 mb-1">Stay Healthy</p>
                <p className="text-xs text-slate-600">Exercise while commuting</p>
              </div>
              <div>
                <div className="text-4xl mb-3">⚡</div>
                <p className="text-sm font-semibold text-slate-900 mb-1">Save Time</p>
                <p className="text-xs text-slate-600">Beat campus traffic easily</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AVAILABLE BIKES SECTION */}
      <section className="bg-[#FCF6D9] py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#364FAB] mb-4">
              Available Now
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Grab a Bike & Start Riding
            </h2>
            <p className="text-lg text-slate-700 max-w-2xl mx-auto">
              Choose any available bike below and scan the QR code to unlock. It's completely free!
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {mockCycles.filter(c => c.isAvailableNow).map((cycle) => (
              <motion.div key={cycle.id} variants={fadeInUp}>
                <CycleCard cycle={cycle} />
              </motion.div>
            ))}
          </motion.div>

          {mockCycles.filter(c => !c.isAvailableNow).length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-8 text-center"
            >
              <p className="text-sm text-slate-600">
                {mockCycles.filter(c => !c.isAvailableNow).length} bike(s) currently in use. Check back soon!
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* MAP PREVIEW SECTION */}
      <section className="bg-[#FCF6D9] py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative"
          >
            <div className="absolute -top-6 -right-4 h-32 w-32 rounded-full bg-[#364FAB]/25 blur-3xl" />
            <div className="absolute -bottom-8 -left-6 h-32 w-32 rounded-full bg-[#93BC25]/25 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-2 ring-[#364FAB]/60">
              <div className="border-b border-white/40 px-6 py-4 flex items-center justify-between bg-white/90 backdrop-blur">
                <div>
                  <p className="text-base font-semibold text-slate-900">
                    Live Bike Locations
                  </p>
                  <p className="text-sm text-slate-600">RTU Campus & Surrounding Areas</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFullMap(true)}
                  className="text-sm rounded-full border-2 border-[#364FAB]/70 px-4 py-2 text-[#364FAB] font-semibold bg-white hover:bg-[#FCF6D9] transition-all"
                >
                  View Full Map
                </button>
              </div>
              <div className="h-96 bg-white">
                <MapView cycles={mockCycles} fullScreen />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FULL MAP MODAL */}
      <AnimatePresence>
        {showFullMap && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFullMap(false)}
          >
            <motion.div
              className="bg-[#FCF6D9] rounded-3xl shadow-2xl w-full h-full max-w-6xl max-h-[90vh] flex flex-col border-2 border-[#364FAB]/60"
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#364FAB]/40 bg-white/90">
                <h3 className="text-lg font-semibold text-slate-900">
                  All Available Bikes · RTU Campus
                </h3>
                <button
                  onClick={() => setShowFullMap(false)}
                  className="text-sm rounded-full border border-slate-400 px-4 py-2 text-slate-800 hover:bg-[#FCF6D9] transition-all"
                >
                  Close
                </button>
              </div>
              <div className="flex-1 p-4 bg-white">
                <MapView cycles={mockCycles} fullScreen />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
