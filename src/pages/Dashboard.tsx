// pages/Dashboard.tsx
import { motion } from "framer-motion";
import { useState } from "react";

const dualBg =
  "bg-gradient-to-br from-[#364FAB]/35 via-[#364FAB]/10 to-[#93BC25]/25";

const fadeUp = {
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

// Mock user data
const mockUserData = {
  name: "John Doe",
  email: "john.doe@rtu.lv",
  studentId: "RTU2024001",
  daysActive: 12,
  daysRemaining: 8,
  totalPoints: 47.8,
  totalKm: 38.5,
  co2Saved: 8.085, // kg (38.5 km * 0.21)
  ridesCompleted: 15,
  avgRideDistance: 2.57, // km
};

// Mock ride history
const mockRides = [
  { id: 1, date: "2024-12-07", distance: 3.2, points: 1.3, co2: 0.672, from: "RTU Main", to: "Library" },
  { id: 2, date: "2024-12-06", distance: 2.1, points: 1.1, co2: 0.441, from: "Dorm", to: "RTU Main" },
  { id: 3, date: "2024-12-06", distance: 4.5, points: 2.1, co2: 0.945, from: "RTU Main", to: "City Center" },
  { id: 4, date: "2024-12-05", distance: 1.8, points: 1.0, co2: 0.378, from: "Library", to: "Cafeteria" },
  { id: 5, date: "2024-12-05", distance: 5.2, points: 2.8, co2: 1.092, from: "Dorm", to: "Shopping Mall" },
];

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "rides">("overview");

  // Calculate points progress (assuming max achievable in 20 days is ~150 points)
  const pointsProgress = (mockUserData.totalPoints / 150) * 100;

  return (
    <main className="pt-20 min-h-screen bg-[#FCF6D9] text-slate-900">
      <div className="max-w-7xl mx-auto px-4 pb-12">
        {/* TOP HEADER / HERO */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          className={`mt-6 rounded-3xl border border-[#364FAB]/60 shadow-xl ${dualBg} px-6 py-6 md:px-8 md:py-8 relative overflow-hidden`}
        >
          {/* animated glows */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-[#364FAB]/40 blur-3xl"
            animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.06, 1] }}
            transition={{ duration: 7, repeat: Infinity }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-16 bottom-0 h-40 w-40 rounded-full bg-[#93BC25]/40 blur-3xl"
            animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.08, 1] }}
            transition={{ duration: 7.5, repeat: Infinity }}
          />

          <div className="relative">
            <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-800">
                    My Dashboard
                  </p>
                  {/* live pulse */}
                  <motion.span
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#93BC25]/70 px-3 py-1 text-xs font-medium text-[#577918]"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  >
                    <motion.span
                      className="h-2 w-2 rounded-full bg-[#93BC25]"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                    Active
                  </motion.span>
                </div>

                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                  Welcome back, {mockUserData.name}!
                </h1>
                <p className="text-sm md:text-base text-slate-700 max-w-2xl">
                  You're doing great! Keep cycling to earn more points and help save the environment.
                </p>
              </div>

              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl bg-white/95 border border-[#364FAB]/60 px-5 py-4 shadow-lg min-w-[200px]"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
                  Free Trial Period
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold text-[#364FAB]">
                    {mockUserData.daysRemaining}
                  </p>
                  <p className="text-sm text-slate-600">days left</p>
                </div>
                <div className="mt-2 w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#364FAB] to-[#93BC25]"
                    initial={{ width: 0 }}
                    animate={{ width: `${(mockUserData.daysActive / 20) * 100}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Day {mockUserData.daysActive} of 20
                </p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* MAIN STATS CARDS */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-8 grid gap-6 md:grid-cols-3"
        >
          {/* Total Points Card */}
          <motion.div
            layout
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.03 }}
            transition={{ duration: 0.18 }}
            className={`rounded-3xl border border-[#364FAB]/70 shadow-lg ${dualBg} p-[3px]`}
          >
            <div className="h-full rounded-3xl bg-white/95 px-6 py-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Total Points
                </p>
                <span className="text-3xl">🏆</span>
              </div>
              <motion.p
                className="text-4xl font-bold text-[#364FAB] mb-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {mockUserData.totalPoints.toFixed(1)}
              </motion.p>
              <div className="mt-auto">
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden mb-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#364FAB] to-[#93BC25]"
                    initial={{ width: 0 }}
                    animate={{ width: `${pointsProgress}%` }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                  />
                </div>
                <p className="text-xs text-slate-600">
                  {pointsProgress.toFixed(0)}% of estimated max potential
                </p>
              </div>
            </div>
          </motion.div>

          {/* Distance Card */}
          <motion.div
            layout
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.03 }}
            transition={{ duration: 0.18 }}
            className={`rounded-3xl border border-[#93BC25]/70 shadow-lg ${dualBg} p-[3px]`}
          >
            <div className="h-full rounded-3xl bg-white/95 px-6 py-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Distance Ridden
                </p>
                <span className="text-3xl">🚴</span>
              </div>
              <motion.p
                className="text-4xl font-bold text-[#93BC25] mb-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {mockUserData.totalKm.toFixed(1)}
                <span className="text-2xl text-slate-600"> km</span>
              </motion.p>
              <p className="text-sm text-slate-600 mt-auto">
                Avg: {mockUserData.avgRideDistance.toFixed(1)} km per ride
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {mockUserData.ridesCompleted} rides completed
              </p>
            </div>
          </motion.div>

          {/* CO2 Saved Card */}
          <motion.div
            layout
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.03 }}
            transition={{ duration: 0.18 }}
            className={`rounded-3xl border border-[#DDBA7D]/70 shadow-lg ${dualBg} p-[3px]`}
          >
            <div className="h-full rounded-3xl bg-white/95 px-6 py-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  CO₂ Saved
                </p>
                <span className="text-3xl">🌱</span>
              </div>
              <motion.p
                className="text-4xl font-bold text-[#577918] mb-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {mockUserData.co2Saved.toFixed(1)}
                <span className="text-2xl text-slate-600"> kg</span>
              </motion.p>
              <p className="text-sm text-slate-600 mt-auto">
                Equivalent to not driving a car
              </p>
              <p className="text-xs text-slate-500 mt-1">
                ~{(mockUserData.co2Saved * 4.76).toFixed(0)} trees planted worth
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* TABS */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
          className="mt-10 flex items-center gap-3 border-b border-slate-300"
        >
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-6 py-3 font-semibold transition-all border-b-2 ${
              activeTab === "overview"
                ? "text-[#364FAB] border-[#364FAB]"
                : "text-slate-600 border-transparent hover:text-slate-900"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("rides")}
            className={`px-6 py-3 font-semibold transition-all border-b-2 ${
              activeTab === "rides"
                ? "text-[#364FAB] border-[#364FAB]"
                : "text-slate-600 border-transparent hover:text-slate-900"
            }`}
          >
            Ride History
          </button>
        </motion.div>

        {/* TAB CONTENT */}
        {activeTab === "overview" && (
          <motion.section
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-8 space-y-8"
          >
            {/* Points Breakdown */}
            <motion.div
              variants={fadeUp}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[#E4D6A8]"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                How You Earned Your Points
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#364FAB] mb-4">
                    Points Formula Reminder
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center pb-2 border-b">
                      <span className="text-slate-700">1 km ride</span>
                      <span className="font-semibold text-[#364FAB]">1.0 pts</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b">
                      <span className="text-slate-700">2 km ride</span>
                      <span className="font-semibold text-[#93BC25]">1.0 + 0.1 = 1.1 pts</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b">
                      <span className="text-slate-700">3 km ride</span>
                      <span className="font-semibold text-[#364FAB]">1.1 + 0.2 = 1.3 pts</span>
                    </div>
                    <div className="flex justify-between items-center pb-2">
                      <span className="text-slate-700">4 km ride</span>
                      <span className="font-semibold text-[#93BC25]">1.3 + 0.3 = 1.6 pts</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#93BC25] mb-4">
                    Your Best Rides
                  </h3>
                  <div className="space-y-3">
                    {mockRides.slice(0, 3).sort((a, b) => b.points - a.points).map((ride) => (
                      <div key={ride.id} className="flex items-center justify-between bg-gradient-to-r from-[#93BC25]/10 to-transparent rounded-xl p-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {ride.from} → {ride.to}
                          </p>
                          <p className="text-xs text-slate-600">{ride.distance} km</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-[#364FAB]">{ride.points}</p>
                          <p className="text-xs text-slate-600">points</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Rewards Preview */}
            <motion.div
              variants={fadeUp}
              className="bg-gradient-to-br from-[#364FAB]/10 to-[#93BC25]/10 rounded-3xl p-8 border border-[#364FAB]/30"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Available Rewards
              </h2>
              <p className="text-slate-700 mb-6">
                Redeem your {mockUserData.totalPoints.toFixed(1)} points for these rewards:
              </p>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                  <span className="text-3xl mb-3 block">🍕</span>
                  <h3 className="font-semibold text-slate-900 mb-1">Vending Credit</h3>
                  <p className="text-sm text-slate-600 mb-3">Get snacks & drinks</p>
                  <p className="text-lg font-bold text-[#364FAB]">10 pts</p>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                  <span className="text-3xl mb-3 block">👕</span>
                  <h3 className="font-semibold text-slate-900 mb-1">RTU Merch</h3>
                  <p className="text-sm text-slate-600 mb-3">Exclusive gear</p>
                  <p className="text-lg font-bold text-[#93BC25]">25 pts</p>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                  <span className="text-3xl mb-3 block">🎉</span>
                  <h3 className="font-semibold text-slate-900 mb-1">Event Ticket</h3>
                  <p className="text-sm text-slate-600 mb-3">Free campus events</p>
                  <p className="text-lg font-bold text-[#364FAB]">15 pts</p>
                </div>
              </div>
            </motion.div>
          </motion.section>
        )}

        {activeTab === "rides" && (
          <motion.section
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-8"
          >
            <motion.div variants={fadeUp} className="bg-white rounded-3xl p-8 shadow-lg border border-[#E4D6A8]">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Recent Rides
              </h2>
              
              <div className="space-y-3">
                {mockRides.map((ride, idx) => (
                  <motion.div
                    key={ride.id}
                    layout
                    variants={fadeUp}
                    whileHover={{ x: 4, scale: 1.01 }}
                    transition={{ duration: 0.15, delay: idx * 0.02 }}
                    className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 hover:border-[#364FAB]/40 hover:shadow-md transition-all"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-2xl">🚴</span>
                        <div>
                          <p className="font-semibold text-slate-900">
                            {ride.from} → {ride.to}
                          </p>
                          <p className="text-xs text-slate-600">{ride.date}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6 text-center">
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Distance</p>
                        <p className="font-semibold text-slate-900">{ride.distance} km</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Points</p>
                        <p className="font-bold text-[#364FAB]">{ride.points}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">CO₂ Saved</p>
                        <p className="font-semibold text-[#93BC25]">{ride.co2} kg</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.section>
        )}
      </div>
    </main>
  );
}
