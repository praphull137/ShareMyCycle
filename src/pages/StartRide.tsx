// pages/StartRide.tsx
import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { MapView } from "../components/MapView";
import { mockCycles } from "../data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

// Mock class schedule
const mockSchedule = [
  { time: "09:00", class: "Advanced Programming", location: "RTU Main Building" },
  { time: "11:00", class: "Data Structures", location: "RTU Lab 3" },
  { time: "14:00", class: "Web Development", location: "RTU CS Building" },
];

export function StartRide() {
  const navigate = useNavigate();
  const location = useLocation();
  const bikeId = location.state?.bikeId || "unknown";
  const bikeName = location.state?.bikeName || "Bike";

  const [destination, setDestination] = useState("");
  // const [selectedClass, setSelectedClass] = useState<string | null>(null); // Not needed for functionality
  const [estimatedDistance, setEstimatedDistance] = useState<number | null>(null);
  const [calculating, setCalculating] = useState(false);

  // Calculate points based on distance (using the formula from requirements)
  const calculatePoints = (km: number): number => {
    if (km <= 0) return 0;
    if (km <= 1) return 1.0;
    
    let points = 1.0;
    let increment = 0.1;
    
    for (let i = 2; i <= Math.ceil(km); i++) {
      points += increment;
      increment += 0.1;
    }
    
    return parseFloat(points.toFixed(2));
  };

  const calculateCO2Saved = (km: number): number => {
    return parseFloat((km * 0.21).toFixed(3));
  };

  const calculateTravelTime = (km: number): number => {
    // Average cycling speed: 15 km/h
    const hours = km / 15;
    return Math.round(hours * 60); // return minutes
  };

  const getNextClass = () => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    for (const classItem of mockSchedule) {
      const [hours, minutes] = classItem.time.split(":").map(Number);
      const classTime = hours * 60 + minutes;
      
      if (classTime > currentTime) {
        return { ...classItem, minutesUntil: classTime - currentTime };
      }
    }
    return null;
  };

  const nextClass = getNextClass();

  const handleCalculate = () => {
    if (!destination.trim()) return;
    
    setCalculating(true);
    
    // Simulate calculation with random distance between 1-10 km
    setTimeout(() => {
      const randomDistance = parseFloat((Math.random() * 9 + 1).toFixed(1));
      setEstimatedDistance(randomDistance);
      setCalculating(false);
    }, 1000);
  };

  const handleSelectClass = (classLocation: string) => {
    setDestination(classLocation);
    // setSelectedClass(classLocation); // Not needed
    // Auto-calculate when class is selected
    setTimeout(() => {
      const randomDistance = parseFloat((Math.random() * 4 + 1).toFixed(1));
      setEstimatedDistance(randomDistance);
    }, 500);
  };

  const handleStartRide = () => {
    if (estimatedDistance === null) return;
    
    navigate("/active-ride", {
      state: {
        bikeId,
        bikeName,
        destination,
        estimatedDistance,
        estimatedPoints: calculatePoints(estimatedDistance),
        estimatedCO2: calculateCO2Saved(estimatedDistance),
      },
    });
  };

  const points = estimatedDistance ? calculatePoints(estimatedDistance) : 0;
  const co2Saved = estimatedDistance ? calculateCO2Saved(estimatedDistance) : 0;
  const travelTime = estimatedDistance ? calculateTravelTime(estimatedDistance) : 0;
  
  const willMakeItToClass = nextClass 
    ? travelTime < nextClass.minutesUntil 
    : true;

  return (
    <main className="pt-20 min-h-screen bg-[#FCF6D9] text-slate-900">
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#364FAB]/30 shadow-sm mb-4">
              <span className="h-2 w-2 rounded-full bg-[#93BC25] animate-pulse" />
              <span className="text-sm font-semibold text-[#364FAB]">Bike Unlocked</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Where are you going?
            </h1>
            <p className="text-slate-600">
              Riding: <span className="font-semibold">{bikeName}</span>
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Destination Input */}
            <div className="space-y-6">
              {/* Quick Class Selection */}
              {nextClass && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-br from-[#364FAB]/10 to-[#93BC25]/10 rounded-3xl p-6 border border-[#364FAB]/30"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🎓</span>
                    <h3 className="font-semibold text-slate-900">Next Class</h3>
                  </div>
                  <div className="bg-white rounded-2xl p-4 mb-3">
                    <p className="font-semibold text-slate-900 mb-1">{nextClass.class}</p>
                    <p className="text-sm text-slate-600 mb-2">{nextClass.location}</p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2 py-1 bg-[#93BC25]/20 text-[#577918] rounded-full font-medium">
                        {nextClass.time}
                      </span>
                      <span className="text-slate-600">
                        in {nextClass.minutesUntil} minutes
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSelectClass(nextClass.location)}
                    className="w-full py-3 rounded-full bg-gradient-to-r from-[#364FAB] to-[#93BC25] text-white font-semibold hover:shadow-lg transition-all"
                  >
                    Go to Class
                  </button>
                </motion.div>
              )}

              {/* Manual Destination Input */}
              <div className="bg-white rounded-3xl p-6 shadow-lg border border-[#E4D6A8]">
                <h3 className="font-semibold text-slate-900 mb-4">
                  Or Enter Destination Manually
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Destination
                    </label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        // setSelectedClass(null); // Not needed
                        setEstimatedDistance(null);
                      }}
                      placeholder="e.g., RTU Library, City Center..."
                      className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#364FAB]"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCalculate}
                    disabled={!destination.trim() || calculating}
                    className={`w-full py-3 rounded-full font-semibold transition-all ${
                      destination.trim() && !calculating
                        ? "bg-[#364FAB] text-white hover:bg-[#2b3f88]"
                        : "bg-slate-300 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    {calculating ? "Calculating..." : "Calculate Route"}
                  </motion.button>
                </div>
              </div>

              {/* Calculations Result */}
              {estimatedDistance !== null && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl p-6 shadow-lg border border-[#93BC25]/30"
                >
                  <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">📊</span>
                    Trip Estimates
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Distance</p>
                        <p className="text-xs text-slate-600">Estimated route length</p>
                      </div>
                      <p className="text-2xl font-bold text-[#364FAB]">
                        {estimatedDistance} <span className="text-base">km</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Points to Earn</p>
                        <p className="text-xs text-slate-600">Based on distance formula</p>
                      </div>
                      <p className="text-2xl font-bold text-[#93BC25]">
                        {points} <span className="text-base">pts</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">CO₂ Saved</p>
                        <p className="text-xs text-slate-600">vs. driving a car</p>
                      </div>
                      <p className="text-2xl font-bold text-[#577918]">
                        {co2Saved} <span className="text-base">kg</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Travel Time</p>
                        <p className="text-xs text-slate-600">At avg. cycling speed</p>
                      </div>
                      <p className="text-2xl font-bold text-[#364FAB]">
                        ~{travelTime} <span className="text-base">min</span>
                      </p>
                    </div>
                  </div>

                  {/* Class Time Check */}
                  {nextClass && (
                    <div className={`mt-4 p-3 rounded-xl ${
                      willMakeItToClass 
                        ? "bg-[#93BC25]/10 border border-[#93BC25]/30" 
                        : "bg-red-100 border border-red-300"
                    }`}>
                      <p className="text-sm font-semibold flex items-center gap-2">
                        <span className="text-xl">{willMakeItToClass ? "✅" : "⚠️"}</span>
                        {willMakeItToClass 
                          ? `You'll make it to class on time!` 
                          : `You might be late for class!`
                        }
                      </p>
                      {willMakeItToClass && (
                        <p className="text-xs text-slate-600 mt-1">
                          You have {nextClass.minutesUntil - travelTime} minutes to spare
                        </p>
                      )}
                    </div>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleStartRide}
                    className="w-full mt-6 py-4 rounded-full bg-gradient-to-r from-[#364FAB] to-[#93BC25] text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    Start Ride 🚴
                  </motion.button>
                </motion.div>
              )}
            </div>

            {/* Right Column - Map */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-3xl shadow-lg overflow-hidden border border-[#E4D6A8]"
              >
                <div className="px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-[#364FAB]/5 to-[#93BC25]/5">
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                    <span className="text-xl">🗺️</span>
                    Live Map View
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Your current location and nearby bikes
                  </p>
                </div>
                <div className="h-[400px]">
                  <MapView cycles={mockCycles} fullScreen />
                </div>
              </motion.div>

              <button
                onClick={() => navigate(-1)}
                className="w-full py-3 rounded-full border-2 border-slate-300 text-slate-700 font-semibold hover:bg-white transition-all"
              >
                Cancel Ride
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

