// pages/ScanBike.tsx
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export function ScanBike() {
  const navigate = useNavigate();
  const location = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bikeId = location.state?.bikeId || "unknown";
  const bikeName = location.state?.bikeName || "Bike";

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }, // Use back camera on mobile
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Unable to access camera. Please ensure camera permissions are granted.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      setCameraActive(false);
    }
  };

  const handleScan = () => {
    setScanning(true);
    
    // Simulate scanning process (since we don't have real QR codes yet)
    setTimeout(() => {
      setScanning(false);
      stopCamera();
      // Navigate to start ride page
      navigate("/start-ride", {
        state: { bikeId, bikeName },
      });
    }, 1500);
  };

  const handleManualEntry = () => {
    stopCamera();
    navigate("/start-ride", {
      state: { bikeId, bikeName },
    });
  };

  return (
    <main className="pt-20 min-h-screen bg-[#FCF6D9] text-slate-900">
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8"
        >
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Scan Bike QR Code
            </h1>
            <p className="text-slate-600">
              Position the QR code within the frame to unlock {bikeName}
            </p>
          </div>

          {/* Camera View */}
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-[#364FAB]/30">
            <div className="relative aspect-[3/4] max-h-[600px] bg-slate-900">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />

              {/* Scanning Overlay */}
              {cameraActive && (
                <>
                  {/* Corner guides */}
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="relative w-64 h-64">
                      {/* Top-left corner */}
                      <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[#93BC25]" />
                      {/* Top-right corner */}
                      <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-[#93BC25]" />
                      {/* Bottom-left corner */}
                      <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-[#93BC25]" />
                      {/* Bottom-right corner */}
                      <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[#93BC25]" />

                      {/* Scanning line animation */}
                      {scanning && (
                        <motion.div
                          className="absolute left-0 right-0 h-1 bg-[#93BC25] shadow-lg shadow-[#93BC25]/50"
                          animate={{
                            top: ["0%", "100%"],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                    </div>
                  </div>

                  {/* Instructions overlay */}
                  <div className="absolute top-4 left-4 right-4">
                    <div className="bg-black/70 backdrop-blur-sm rounded-2xl px-4 py-3 text-white text-center">
                      <p className="text-sm font-medium">
                        {scanning ? "Scanning QR Code..." : "Align QR code within the frame"}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* Error message */}
              {error && (
                <div className="absolute inset-0 flex items-center justify-center p-8 bg-slate-900/90">
                  <div className="text-center">
                    <div className="text-5xl mb-4">📷</div>
                    <p className="text-white text-sm mb-4">{error}</p>
                    <button
                      onClick={startCamera}
                      className="px-6 py-2 bg-[#364FAB] text-white rounded-full font-semibold hover:bg-[#2b3f88] transition-all"
                    >
                      Retry
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="p-6 space-y-3 bg-gradient-to-b from-white to-[#FCF6D9]/50">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleScan}
                disabled={!cameraActive || scanning}
                className={`w-full py-4 rounded-full font-semibold text-lg transition-all ${
                  cameraActive && !scanning
                    ? "bg-gradient-to-r from-[#364FAB] to-[#93BC25] text-white shadow-lg hover:shadow-xl"
                    : "bg-slate-300 text-slate-500 cursor-not-allowed"
                }`}
              >
                {scanning ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block"
                    >
                      ⟳
                    </motion.span>
                    Scanning...
                  </span>
                ) : (
                  "Scan QR Code"
                )}
              </motion.button>

              <button
                onClick={handleManualEntry}
                className="w-full py-3 rounded-full border-2 border-[#364FAB]/50 bg-white text-[#364FAB] font-semibold hover:bg-[#FCF6D9] transition-all"
              >
                Skip Scan (Development Mode)
              </button>

              <button
                onClick={() => navigate(-1)}
                className="w-full py-3 rounded-full text-slate-600 font-medium hover:text-slate-900 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 bg-gradient-to-r from-[#364FAB]/10 to-[#93BC25]/10 rounded-2xl p-6 border border-[#364FAB]/30"
          >
            <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">💡</span>
              Quick Tips
            </h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-[#93BC25] mt-1">•</span>
                <span>Ensure good lighting for accurate scanning</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#93BC25] mt-1">•</span>
                <span>Hold your phone steady and keep the QR code in focus</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#93BC25] mt-1">•</span>
                <span>The QR code is usually located on the bike's handlebar or frame</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}


