import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaCrown,
  FaStar,
  FaUsers,
  FaClock,
  FaCertificate,
  FaGraduationCap,
  FaMedal,
  FaArrowDown,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState("monthly");
  const [expandedCard, setExpandedCard] = useState(null);
  const navigate = useNavigate();

  const toSlug = (str) =>
    str.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

  const handlePlanSelect = (plan) => {
    const slug = toSlug(plan);
    navigate(`/payment?plan=${slug}&billing=${billingPeriod}`);
  };

  const toggleCardExpand = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const pricingPlans = [
    {
      title: "Boshlangich",
      price: "Bepul",
      annualPrice: "Bepul",
      period: "oyiga",
      features: [
        "5 ta asosiy kurs",
        "Loyiha mashg'ulotlari",
        "Commmunityga kirish",
        "1 oy mentorlik",
        "Basic sertifikat",
        "Qo'llab-quvvatlash",
      ],
      recommended: false,
      icon: <FaStar className="text-yellow-500" />,
    },
    {
      title: "Professional",
      price: "299,000 so'm",
      annualPrice: "2,490,000 so'm",
      period: "oyiga",
      features: [
        "Barcha kurslar (20+)",
        "Shaxsiy loyihalar",
        "1-1 mentorlik",
        "Sertifikat",
        "Ish topishda yordam",
        "CV yaratish yordami",
        "Premium qo'llab-quvvatlash",
      ],
      recommended: true,
      icon: <FaCrown className="text-purple-500" />,
    },
    {
      title: "Premium",
      price: "499,000 so'm",
      annualPrice: "5,490,000 so'm",
      period: "oyiga",
      features: [
        "Barcha kurslar + yangilanishlar",
        "Shaxsiy loyihalar",
        "1-1 mentorlik (cheksiz)",
        "Xalqaro sertifikat",
        "Karyera maslahati",
        "Premium qo'llab-quvvatlash 24/7",
        "Shaxsiy karyera rejasi",
        "Interview tayyorgarligi",
      ],
      recommended: false,
      icon: <FaMedal className="text-orange-500" />,
    },
  ];

  const features = [
    {
      icon: <FaUsers className="text-indigo-600 text-xl" />,
      title: "5000+ O'quvchi",
      description: "Dunyo miqyosida faol o'quvchilar jamoasi",
    },
    {
      icon: <FaClock className="text-green-600 text-xl" />,
      title: "24/7 Kirish",
      description: "Istalgan vaqt, istalgan joyda o'rganing",
    },
    {
      icon: <FaCertificate className="text-blue-600 text-xl" />,
      title: "Sertifikat",
      description: "Xalqaro tan olingan sertifikatlar",
    },
    {
      icon: <FaGraduationCap className="text-purple-600 text-xl" />,
      title: "Mentorlik",
      description: "Tajribali mutaxassislardan 1-1 darslar",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-6 md:px-20 py-16">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-10 mb-12"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-default"
        >
          Narxlar
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed cursor-default"
        >
          O'zingizga mos tarifni tanlang va sifatli ta'lim olishni boshlang
        </motion.p>
      </motion.header>

      {/* Billing Toggle */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-md mx-auto mb-12"
      >
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="flex items-center justify-center">
            <span
              className={`text-sm font-medium ${
                billingPeriod === "monthly"
                  ? "text-indigo-600"
                  : "text-gray-500"
              } cursor-default`}
            >
              Oylik To'lov
            </span>
            <button
              onClick={() =>
                setBillingPeriod(
                  billingPeriod === "monthly" ? "annual" : "monthly"
                )
              }
              className="mx-4 relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 cursor-pointer"
            >
              <span
                className={`${
                  billingPeriod === "annual" ? "translate-x-6" : "translate-x-1"
                } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
              />
            </button>
            <span
              className={`text-sm font-medium ${
                billingPeriod === "annual" ? "text-indigo-600" : "text-gray-500"
              } cursor-default`}
            >
              Yillik To'lov
            </span>
            {billingPeriod === "annual" && (
              <span className="ml-2 bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full cursor-default">
                2 oy bepul
              </span>
            )}
          </div>
        </div>
      </motion.div>

      {/* Pricing Plans */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto mb-20"
      >
        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className={`bg-white rounded-2xl shadow-lg border-2 hover:shadow-xl transition-all overflow-hidden flex flex-col ${
                plan.recommended
                  ? "border-indigo-500 relative"
                  : "border-gray-100"
              }`}
            >
              {plan.recommended && (
                <div className="bg-indigo-500 text-white text-sm font-bold px-4 py-1 rounded-full absolute -top-0 left-1/2 transform -translate-x-1/2 z-10 cursor-default">
                  ENG MASHXUR
                </div>
              )}

              {/* Card Content */}
              <div className="p-8 flex-1">
                <div className="flex items-center mb-4">
                  <div className="text-2xl mr-3">{plan.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 cursor-pointer">
                    {plan.title}
                  </h3>
                </div>

                <div className="mb-6">
                  <span className="text-3xl font-bold text-indigo-600 cursor-default">
                    {billingPeriod === "monthly" ? plan.price : plan.annualPrice}{" "}
                  </span>
                  <span className="text-gray-600 text-sm ml-2 cursor-default">
                    /{billingPeriod === "monthly" ? "oy" : "yil"}
                  </span>
                  {billingPeriod === "annual" && (
                    <div className="text-green-600 text-sm font-semibold mt-1 cursor-default">
                      💰 2 oy bepul tejang!
                    </div>
                  )}
                </div>

                <ul className="mb-8 space-y-3">
                  {plan.features.slice(0, 4).map((feature, j) => (
                    <li key={j} className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                      <span className="text-gray-700 cursor-default">{feature}</span>
                    </li>
                  ))}
                </ul>

                {expandedCard === i && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3 mb-4"
                  >
                    {plan.features.slice(4).map((feature, j) => (
                      <li key={j + 4} className="flex items-start">
                        <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                        <span className="text-gray-700 cursor-default">{feature}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </div>

              {/* Expand/Collapse Button */}
              <div className="px-8 pb-4">
                <button
                  onClick={() => toggleCardExpand(i)}
                  className="flex items-center justify-center w-full text-indigo-600 hover:text-indigo-800 text-sm font-medium mb-4 cursor-pointer"
                >
                  {expandedCard === i ? "Kamroq ko'rsatish" : "Batafsil ko'rsatish"}
                  <motion.span
                    animate={{ rotate: expandedCard === i ? 180 : 0 }}
                    className="ml-2"
                  >
                    <FaArrowDown />
                  </motion.span>
                </button>
              </div>

              {/* Action Button - Fixed at bottom */}
              <div className="px-8 pb-8 mt-auto">
                <button
                  onClick={() => handlePlanSelect(plan.title)}
                  className={`w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                    plan.recommended
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
                  } cursor-pointer`}
                >
                  {plan.recommended ? "Hoziroq Boshlash" : "Tarifni Tanlash"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto mb-20"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center cursor-default">
          Barcha Tariflarda Beriladigan Afzalliklar
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="bg-white p-6 rounded-2xl shadow-lg text-center border border-gray-100 hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 cursor-pointer">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm cursor-default">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Additional CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white"
      >
        <motion.h2
          custom={0}
          variants={fadeUp}
          className="text-2xl md:text-3xl font-bold mb-4 cursor-default"
        >
          Hali Tanishmadingizmi?
        </motion.h2>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="text-indigo-100 mb-6 max-w-2xl mx-auto cursor-default"
        >
          Bepul demo darslarimiz bilan tanishib chiqing va platformamizning imkoniyatlarini sinab ko'ring
        </motion.p>
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => navigate("/courses")}
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Bepul Darslarni Ko'rish
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Konsultatsiya Olish
          </button>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default Pricing;