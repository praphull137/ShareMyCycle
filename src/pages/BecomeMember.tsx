// pages/BecomeMember.tsx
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

export function BecomeMember() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const benefits = [
    {
      icon: "🌱",
      title: "Sustainability Impact",
      description: "Support eco-friendly transportation and reduce campus carbon footprint"
    },
    {
      icon: "🎓",
      title: "Student Engagement",
      description: "Connect with RTU students and build brand awareness among future professionals"
    },
    {
      icon: "📊",
      title: "Brand Visibility",
      description: "Logo placement on bikes, app, and promotional materials across campus"
    },
    {
      icon: "💼",
      title: "CSR Goals",
      description: "Achieve corporate social responsibility objectives through meaningful partnerships"
    },
  ];

  return (
    <main className="pt-20 min-h-screen bg-[#FCF6D9] text-slate-900">
      <div className="max-w-6xl mx-auto px-4 pb-12">
        {/* Hero Section */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-8 text-center"
        >
          <motion.div
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium tracking-wide text-[#364FAB] border border-[#364FAB]/40 shadow-sm mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-[#93BC25]" />
            Partnership Opportunities
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Fund Sustainable
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#364FAB] to-[#93BC25]">
              {" "}Student Mobility
            </span>
          </h1>
          
          <p className="text-lg text-slate-700 max-w-2xl mx-auto mb-8">
            Partner with ShareMyCycle RTU to promote eco-friendly transportation while 
            building meaningful connections with students and the university community.
          </p>
        </motion.section>

        {/* Benefits Grid */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 grid md:grid-cols-2 gap-6"
        >
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white rounded-3xl p-6 shadow-lg border border-[#E4D6A8]"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-slate-600">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.section>

        {/* Stats Section */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 bg-gradient-to-br from-[#364FAB]/10 to-[#93BC25]/10 rounded-3xl p-8 border border-[#364FAB]/30"
        >
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
            Our Impact
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <motion.div variants={fadeUp}>
              <div className="text-4xl font-bold text-[#364FAB] mb-2">500+</div>
              <div className="text-slate-700">Active Students</div>
            </motion.div>
            <motion.div variants={fadeUp}>
              <div className="text-4xl font-bold text-[#93BC25] mb-2">2,500+</div>
              <div className="text-slate-700">Rides per Month</div>
            </motion.div>
            <motion.div variants={fadeUp}>
              <div className="text-4xl font-bold text-[#364FAB] mb-2">1,200kg</div>
              <div className="text-slate-700">CO₂ Saved Monthly</div>
            </motion.div>
          </div>
        </motion.section>

        {/* Contact Form */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-lg border border-[#E4D6A8] p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Get in Touch
            </h2>
            <p className="text-slate-600 mb-6">
              Fill out the form below and we'll get back to you within 24 hours to discuss partnership opportunities.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Your Company"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#364FAB]"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#364FAB]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+371 12345678"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#364FAB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@company.com"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#364FAB]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your interest in partnering with ShareMyCycle RTU..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#E4D6A8] bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#364FAB] resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-[#364FAB] to-[#93BC25] text-white font-semibold rounded-lg hover:shadow-lg transition-all"
              >
                Submit Partnership Inquiry
              </motion.button>
            </form>
          </div>
        </motion.section>
      </div>
    </main>
  );
}


