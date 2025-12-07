// App.tsx
import { Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import "leaflet/dist/leaflet.css";

// pages
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import { Login } from "./pages/Login";
import { Profile } from "./pages/Profile";
import { BecomeMember } from "./pages/BecomeMember";
import { ScanBike } from "./pages/ScanBike";
import { StartRide } from "./pages/StartRide";
import { ActiveRide } from "./pages/ActiveRide";
import { RideSummary } from "./pages/RideSummary";

import { AnimatePresence, motion } from "framer-motion";

const routeVariants = {
  initial: { opacity: 0, y: 12, filter: "blur(2px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.35 },
  },
  exit: {
    opacity: 0,
    y: -12,
    filter: "blur(2px)",
    transition: { duration: 0.25 },
  },
};

function App() {
  const location = useLocation();
   return (
    <div className="min-h-screen flex flex-col bg-[#FCF6D9] text-slate-900">
      <Navbar />
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={routeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="h-full"
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/become-member" element={<BecomeMember />} />
              <Route path="/scan-bike" element={<ScanBike />} />
              <Route path="/start-ride" element={<StartRide />} />
              <Route path="/active-ride" element={<ActiveRide />} />
              <Route path="/ride-summary" element={<RideSummary />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}

export default App;
