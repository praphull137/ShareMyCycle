// pages/Profile.tsx
import { motion } from "framer-motion";
import { useState } from "react";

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

export function Profile() {
  const [userData] = useState({
    name: "John Doe",
    email: "john.doe@rtu.lv",
    studentId: "RTU2024001",
    department: "Computer Science",
    year: "3rd Year",
    memberSince: "September 2024",
  });

  return (
    <main className="pt-20 min-h-screen bg-[#FCF6D9] text-slate-900">
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-8"
        >
          <motion.div variants={fadeUp} className="text-center mb-8">
            <div className="relative inline-flex justify-center mb-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="h-28 w-28 rounded-full bg-gradient-to-br from-[#364FAB] to-[#93BC25] flex items-center justify-center text-4xl text-white font-bold shadow-lg"
              >
                {userData.name.split(" ").map(n => n[0]).join("")}
              </motion.div>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              {userData.name}
            </h1>
            <p className="text-slate-600">{userData.email}</p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="bg-white rounded-3xl shadow-lg border border-[#E4D6A8] p-8"
          >
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              Personal Information
            </h2>
            
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={userData.name}
                    disabled
                    className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    University Email
                  </label>
                  <input
                    type="email"
                    value={userData.email}
                    disabled
                    className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Student ID
                  </label>
                  <input
                    type="text"
                    value={userData.studentId}
                    disabled
                    className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Department
                  </label>
                  <input
                    type="text"
                    value={userData.department}
                    disabled
                    className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Year
                  </label>
                  <input
                    type="text"
                    value={userData.year}
                    disabled
                    className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Member Since
                  </label>
                  <input
                    type="text"
                    value={userData.memberSince}
                    disabled
                    className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900"
                  />
                </div>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-8 p-4 bg-gradient-to-r from-[#364FAB]/10 to-[#93BC25]/10 rounded-2xl border border-[#364FAB]/30"
            >
              <p className="text-sm text-slate-700">
                <span className="font-semibold">Note:</span> Your profile information is synced with your RTU university account. 
                To update any details, please contact the university administration.
              </p>
            </motion.div>
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}


