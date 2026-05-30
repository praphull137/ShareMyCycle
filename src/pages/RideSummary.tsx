// pages/RideSummary.tsx
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function RideSummary() {
  const location = useLocation();
  const navigate = useNavigate();

  const bikeName = location.state?.bikeName || "Bike";
  const destination = location.state?.destination || "Unknown";
  const distanceTraveled = location.state?.distanceTraveled || 0;
  const pointsEarned = location.state?.pointsEarned || 0;
  const co2Saved = location.state?.co2Saved || 0;
  const duration = location.state?.duration || 0;
  const averageSpeed = location.state?.averageSpeed || "0.0";

  const formatDuration = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) {
      return `${hrs}h ${mins}m`;
    }
    return `${mins}m`;
  };

  useEffect(() => {
    // Celebrate with confetti effect
    const celebrate = () => {
      // Simple celebration animation
      console.log("🎉 Ride completed!");
    };
    celebrate();
  }, []);

  return (
    <main className="pt-20 min-h-screen bg-[#FCF6D9] text-slate-900">
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mt-8"
        >
          {/* Success Header */}
          <motion.div variants={fadeUp} className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="text-8xl mb-4"
            >
              🎉
            </motion.div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Ride Complete!
            </h1>
            <p className="text-lg text-slate-600">
              Great job! You've earned rewards and helped the environment.
            </p>
          </motion.div>

          {/* Main Stats Card */}
          <motion.div
            variants={fadeUp}
            className="bg-gradient-to-br from-[#364FAB]/20 via-white to-[#93BC25]/20 rounded-3xl p-8 shadow-2xl border-2 border-[#364FAB]/30 mb-6"
          >
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="text-5xl font-bold text-[#364FAB] mb-2"
                >
                  {distanceTraveled.toFixed(2)}
                </motion.div>
                <p className="text-sm text-slate-600">Kilometers</p>
              </div>

              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="text-5xl font-bold text-[#93BC25] mb-2"
                >
                  {pointsEarned.toFixed(1)}
                </motion.div>
                <p className="text-sm text-slate-600">Points Earned</p>
              </div>

              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className="text-5xl font-bold text-[#577918] mb-2"
                >
                  {co2Saved.toFixed(2)}
                </motion.div>
                <p className="text-sm text-slate-600">kg CO₂ Saved</p>
              </div>
            </div>

            <div className="border-t border-slate-300 pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-xs text-slate-600 mb-1">Bike</p>
                  <p className="font-semibold text-slate-900">{bikeName}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Destination</p>
                  <p className="font-semibold text-slate-900">{destination}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Duration</p>
                  <p className="font-semibold text-slate-900">{formatDuration(duration)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Avg Speed</p>
                  <p className="font-semibold text-slate-900">{averageSpeed} km/h</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            variants={fadeUp}
            className="grid md:grid-cols-2 gap-4 mb-6"
          >
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-[#E4D6A8]">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🏆</span>
                <div>
                  <h3 className="font-semibold text-slate-900">Points Added</h3>
                  <p className="text-xs text-slate-600">To your account</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-[#93BC25] mb-2">
                +{pointsEarned.toFixed(1)} points
              </p>
              <p className="text-sm text-slate-600">
                Keep riding to earn more rewards!
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg border border-[#E4D6A8]">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🌍</span>
                <div>
                  <h3 className="font-semibold text-slate-900">Impact Made</h3>
                  <p className="text-xs text-slate-600">Environmental contribution</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-[#577918] mb-2">
                {co2Saved.toFixed(2)} kg CO₂
              </p>
              <p className="text-sm text-slate-600">
                Equivalent to ~{(co2Saved * 0.05).toFixed(1)} trees for a day
              </p>
            </div>
          </motion.div>

          {/* Fun Facts */}
          <motion.div
            variants={fadeUp}
            className="bg-gradient-to-r from-[#364FAB]/10 to-[#93BC25]/10 rounded-3xl p-6 border border-[#364FAB]/30 mb-6"
          >
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">💡</span>
              Did You Know?
            </h3>
            <div className="space-y-3 text-sm text-slate-700">
              <p>
                • If everyone at RTU cycled instead of driving for short trips, we could save over{" "}
                <span className="font-semibold text-[#577918]">10 tons of CO₂</span> per month!
              </p>
              <p>
                • Cycling just {distanceTraveled.toFixed(1)} km burns approximately{" "}
                <span className="font-semibold text-[#93BC25]">{Math.round(distanceTraveled * 30)} calories</span>!
              </p>
              <p>
                • You've contributed to making RTU campus more sustainable. Thank you! 🙏
              </p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={fadeUp} className="space-y-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full py-4 rounded-full bg-gradient-to-r from-[#364FAB] to-[#93BC25] text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              View Dashboard
            </button>
            <button
              onClick={() => navigate("/")}
              className="w-full py-3 rounded-full border-2 border-[#364FAB]/50 bg-white text-[#364FAB] font-semibold hover:bg-[#FCF6D9] transition-all"
            >
              Back to Home
            </button>
          </motion.div>

          {/* Social Share (Optional) */}
          <motion.div
            variants={fadeUp}
            className="mt-6 text-center"
          >
            <p className="text-sm text-slate-600 mb-3">
              Share your achievement!
            </p>
            <div className="flex justify-center gap-3">
              <button className="px-4 py-2 rounded-full bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-all">
                Share on Twitter
              </button>
              <button className="px-4 py-2 rounded-full bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-all">
                Share on WhatsApp
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}


