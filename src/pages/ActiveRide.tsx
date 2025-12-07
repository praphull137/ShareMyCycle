// pages/ActiveRide.tsx
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

interface LocationPoint {
  lat: number;
  lng: number;
  timestamp: number;
}

export function ActiveRide() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const bikeId = location.state?.bikeId || "unknown";
  const bikeName = location.state?.bikeName || "Bike";
  const destination = location.state?.destination || "Unknown";
  const estimatedDistance = location.state?.estimatedDistance || 0;
  // estimatedPoints stored but not used in display currently
  // const estimatedPoints = location.state?.estimatedPoints || 0;
  const estimatedCO2 = location.state?.estimatedCO2 || 0;

  // const [rideActive, setRideActive] = useState(true); // Not used in display
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [distanceTraveled, setDistanceTraveled] = useState(0);
  const [duration, setDuration] = useState(0); // in seconds
  // const [locationHistory, setLocationHistory] = useState<LocationPoint[]>([]); // Stored but not displayed
  const [showEndConfirm, setShowEndConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // We'll store location history to track the path
  const locationHistoryRef = useRef<LocationPoint[]>([]);
  
  const watchIdRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  // Calculate distance between two coordinates using Haversine formula
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Calculate points based on distance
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

  // Start GPS tracking
  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    // Get initial position
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const initialPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          timestamp: Date.now(),
        };
        setCurrentLocation({ lat: initialPos.lat, lng: initialPos.lng });
        locationHistoryRef.current = [initialPos];
      },
      (error) => {
        console.error("Error getting initial position:", error);
        setError("Unable to get your location. Please enable location services.");
      }
    );

    // Watch position continuously
    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const newPos: LocationPoint = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          timestamp: Date.now(),
        };

        setCurrentLocation({ lat: newPos.lat, lng: newPos.lng });

        const prev = locationHistoryRef.current;
        if (prev.length === 0) {
          locationHistoryRef.current = [newPos];
          return;
        }

        const lastPos = prev[prev.length - 1];
        const distance = calculateDistance(
          lastPos.lat,
          lastPos.lng,
          newPos.lat,
          newPos.lng
        );

        // Only add if moved more than 10 meters (to filter GPS noise)
        if (distance > 0.01) {
          setDistanceTraveled((prevDist) => prevDist + distance);
          locationHistoryRef.current = [...prev, newPos];
        }
      },
      (error) => {
        console.error("Error watching position:", error);
        setError("GPS tracking error. Please check your location settings.");
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  // Update duration timer
  useEffect(() => {
    const interval = setInterval(() => {
      setDuration(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const pointsEarned = calculatePoints(distanceTraveled);
  const co2Saved = parseFloat((distanceTraveled * 0.21).toFixed(3));
  const averageSpeed = duration > 0 ? (distanceTraveled / (duration / 3600)).toFixed(1) : "0.0";

  const formatDuration = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleEndRide = () => {
    setShowEndConfirm(true);
  };

  const confirmEndRide = () => {
    // setRideActive(false); // Not needed
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }

    // Navigate to summary/dashboard
    navigate("/ride-summary", {
      state: {
        bikeId,
        bikeName,
        destination,
        distanceTraveled,
        pointsEarned,
        co2Saved,
        duration,
        averageSpeed,
      },
    });
  };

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
          <div className="text-center mb-6">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#364FAB] to-[#93BC25] text-white px-6 py-3 rounded-full shadow-lg mb-4"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="text-xl"
              >
                🚴
              </motion.span>
              <span className="font-semibold">Ride in Progress</span>
            </motion.div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">
              Heading to {destination}
            </h1>
            <p className="text-sm text-slate-600">
              Riding: <span className="font-semibold">{bikeName}</span>
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 p-4 bg-red-100 border border-red-300 rounded-2xl text-red-800 text-sm"
            >
              <span className="font-semibold">⚠️ {error}</span>
            </motion.div>
          )}

          {/* Real-time Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Distance */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-3xl p-6 shadow-lg border border-[#364FAB]/30"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Distance
                </p>
                <span className="text-2xl">📍</span>
              </div>
              <motion.p
                key={distanceTraveled}
                initial={{ scale: 1.2, color: "#93BC25" }}
                animate={{ scale: 1, color: "#364FAB" }}
                className="text-3xl font-bold"
              >
                {distanceTraveled.toFixed(2)}
              </motion.p>
              <p className="text-sm text-slate-600">kilometers</p>
            </motion.div>

            {/* Points */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-3xl p-6 shadow-lg border border-[#93BC25]/30"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Points
                </p>
                <span className="text-2xl">🏆</span>
              </div>
              <motion.p
                key={pointsEarned}
                initial={{ scale: 1.2, color: "#364FAB" }}
                animate={{ scale: 1, color: "#93BC25" }}
                className="text-3xl font-bold"
              >
                {pointsEarned.toFixed(1)}
              </motion.p>
              <p className="text-sm text-slate-600">earned so far</p>
            </motion.div>

            {/* CO2 Saved */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-3xl p-6 shadow-lg border border-[#577918]/30"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  CO₂ Saved
                </p>
                <span className="text-2xl">🌱</span>
              </div>
              <motion.p
                key={co2Saved}
                initial={{ scale: 1.2, color: "#93BC25" }}
                animate={{ scale: 1, color: "#577918" }}
                className="text-3xl font-bold"
              >
                {co2Saved.toFixed(2)}
              </motion.p>
              <p className="text-sm text-slate-600">kg CO₂</p>
            </motion.div>

            {/* Duration */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-3xl p-6 shadow-lg border border-[#DDBA7D]/30"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Duration
                </p>
                <span className="text-2xl">⏱️</span>
              </div>
              <p className="text-3xl font-bold text-[#364FAB]">
                {formatDuration(duration)}
              </p>
              <p className="text-sm text-slate-600">hh:mm:ss</p>
            </motion.div>
          </div>

          {/* Map View */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#E4D6A8] mb-6"
          >
            <div className="px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-[#364FAB]/5 to-[#93BC25]/5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                    <span className="text-xl">🗺️</span>
                    Live Location Tracking
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {currentLocation
                      ? `Lat: ${currentLocation.lat.toFixed(6)}, Lng: ${currentLocation.lng.toFixed(6)}`
                      : "Waiting for GPS..."}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-[#364FAB]">Avg Speed</p>
                  <p className="text-lg font-bold text-[#93BC25]">{averageSpeed} km/h</p>
                </div>
              </div>
            </div>
            <div className="h-[400px] bg-slate-100 flex items-center justify-center relative">
              {currentLocation ? (
                <div className="absolute inset-0">
                  <iframe
                    title="Live Location"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${currentLocation.lng - 0.01},${currentLocation.lat - 0.01},${currentLocation.lng + 0.01},${currentLocation.lat + 0.01}&layer=mapnik&marker=${currentLocation.lat},${currentLocation.lng}`}
                  />
                </div>
              ) : (
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="text-5xl mb-4"
                  >
                    📍
                  </motion.div>
                  <p className="text-slate-600">Getting your location...</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Additional Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid md:grid-cols-2 gap-4 mb-6"
          >
            <div className="bg-gradient-to-br from-[#364FAB]/10 to-[#93BC25]/10 rounded-2xl p-5 border border-[#364FAB]/30">
              <h3 className="font-semibold text-slate-900 mb-3">Trip Progress</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Estimated Distance:</span>
                  <span className="font-semibold">{estimatedDistance} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Actual Distance:</span>
                  <span className="font-semibold text-[#364FAB]">{distanceTraveled.toFixed(2)} km</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mt-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#364FAB] to-[#93BC25]"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((distanceTraveled / estimatedDistance) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#93BC25]/10 to-[#577918]/10 rounded-2xl p-5 border border-[#93BC25]/30">
              <h3 className="font-semibold text-slate-900 mb-3">Environmental Impact</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Estimated CO₂:</span>
                  <span className="font-semibold">{estimatedCO2} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Actual CO₂ Saved:</span>
                  <span className="font-semibold text-[#577918]">{co2Saved.toFixed(3)} kg</span>
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  🌳 Equivalent to ~{(co2Saved * 0.05).toFixed(1)} trees for a day
                </p>
              </div>
            </div>
          </motion.div>

          {/* End Ride Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleEndRide}
            className="w-full py-4 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            End Ride
          </motion.button>
        </motion.div>
      </div>

      {/* End Ride Confirmation Modal */}
      <AnimatePresence>
        {showEndConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={() => setShowEndConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">🏁</div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  End Your Ride?
                </h2>
                <p className="text-slate-600">
                  You've traveled {distanceTraveled.toFixed(2)} km and earned {pointsEarned.toFixed(1)} points!
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={confirmEndRide}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#364FAB] to-[#93BC25] text-white font-semibold hover:shadow-lg transition-all"
                >
                  Yes, End Ride
                </button>
                <button
                  onClick={() => setShowEndConfirm(false)}
                  className="w-full py-3 rounded-full border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-all"
                >
                  Continue Riding
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

