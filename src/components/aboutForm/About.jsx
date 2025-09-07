import React, { useState } from "react";
import {
  FaUsers,
  FaChartLine,
  FaAward,
  FaLightbulb,
  FaGlobe,
  FaGraduationCap,
  FaBookOpen,
  FaUserTie,
  FaStar,
  FaRocket,
  FaHeart,
  FaRegHeart,
  FaShare,
  FaClock,
  FaCalendarAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Animatsiya variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const About = () => {
  const [liked, setLiked] = useState({});
  const [activeTab, setActiveTab] = useState("mission");

  const handleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-4 md:px-8 lg:px-20 py-12 space-y-24 md:space-y-32">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-8 md:pt-12"
      >
        <motion.div
          custom={0}
          variants={fadeUp}
          className="inline-flex items-center justify-center bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full mb-4 text-sm md:text-base cursor-pointer"
        >
          <FaGraduationCap className="mr-2" />
          <span>Premium Ta'lim Platformasi</span>
        </motion.div>
        <motion.h1
          custom={1}
          variants={fadeUp}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent h-20 cursor-default"
        >
          Biz Haqimizda
        </motion.h1>
        <motion.p
          custom={2}
          variants={fadeUp}
          className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed cursor-default"
        >
          Zamonaviy ta'limni qayta ixtiro qilish - bu bizning missiyamiz. Har
          bir talabaga moslashtirilgan o'quv tajribasi va dunyo miqyosidagi
          kontent.
        </motion.p>
      </motion.header>

      {/* Stats Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 text-center max-w-6xl mx-auto"
      >
        {[
          {
            value: "10K+",
            label: "Faol O'quvchilar",
            icon: <FaUsers className="text-indigo-500" />,
          },
          {
            value: "50+",
            label: "Ekspert O'qituvchilar",
            icon: <FaUserTie className="text-blue-500" />,
          },
          {
            value: "30+",
            label: "Yo'nalishlar",
            icon: <FaBookOpen className="text-green-500" />,
          },
          {
            value: "98%",
            label: "Muvaffaqiyat Darajasi",
            icon: <FaStar className="text-yellow-500" />,
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={scaleIn}
            className="bg-white rounded-xl md:rounded-2xl shadow-md p-4 md:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer"
          >
            <div className="flex justify-center text-xl md:text-2xl mb-3">
              {item.icon}
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              {item.value}
            </h3>
            <p className="text-gray-600 mt-2 text-xs md:text-sm">
              {item.label}
            </p>
          </motion.div>
        ))}
      </motion.section>

      {/* Mission & Vision Tabs */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto"
      >
        <div className="flex bg-white rounded-2xl shadow-lg mb-8 p-1">
          <button
            onClick={() => setActiveTab("mission")}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === "mission"
                ? "bg-indigo-600 text-white"
                : "text-gray-600 hover:text-indigo-600"
            }`}
          >
            Missiyamiz
          </button>
          <button
            onClick={() => setActiveTab("vision")}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === "vision"
                ? "bg-indigo-600 text-white"
                : "text-gray-600 hover:text-indigo-600"
            }`}
          >
            Maqsadimiz
          </button>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-gray-100 cursor-default"
        >
          {activeTab === "mission" ? (
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="bg-indigo-100 p-4 rounded-2xl cursor-default">
                <FaRocket className="text-3xl text-indigo-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 cursor-default">
                  Bizning Missiyamiz
                </h2>
                <p className="text-gray-600 leading-relaxed cursor-default">
                  Har bir inson uchun qulay, sifatli va arzon ta'limni taqdim
                  etish. Texnologiya va pedagogikaning eng yaxshi jihatlarini
                  birlashtirib, yangi avlod o'quvchilarini tayyorlash. Biz har
                  bir talabaning potensialini ochishga va ularning orzulariga
                  erishishiga yordam beramiz.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="bg-purple-100 p-4 rounded-2xl cursor-default">
                <FaGlobe className="text-3xl text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 cursor-default">
                  Bizning Ko'zim Oldidagi Maqsad
                </h2>
                <p className="text-gray-600 leading-relaxed cursor-default">
                  O'zbekistonda ta'lim sohasida yetakchi platformaga aylanish va
                  xalqaro miqyosda tan olinadigan ta'lim ekotizimini yaratish.
                  Kelajakda 1 million+ o'quvchiga xizmat ko'rsatish va
                  O'zbekiston yoshlarini jahon miqyosidagi mutaxassislarga
                  aylantirish.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto"
      >
        <motion.div custom={0} variants={fadeUp} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 cursor-default">
            Nima Uchun Aynan Biz?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto cursor-default">
            Bizning platformamizni boshqalardan ajratib turadigan asosiy
            xususiyatlar
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: <FaUsers className="text-indigo-600 text-xl md:text-2xl" />,
              title: "Ekspertlar tomonidan yaratilgan kontent",
              text: "Darslar soha mutaxassislari tomonidan tayyorlangan bo'lib, amaliy va nazariy bilimlarni mujassam etadi.",
              color: "bg-indigo-100",
            },
            {
              icon: (
                <FaLightbulb className="text-yellow-500 text-xl md:text-2xl" />
              ),
              title: "Innovatsion yondashuv",
              text: "Sun'iy intellekt va interfaol texnologiyalar yordamida shaxsiylashtirilgan o'quv tajribasi.",
              color: "bg-yellow-100",
            },
            {
              icon: (
                <FaChartLine className="text-green-600 text-xl md:text-2xl" />
              ),
              title: "Progressni kuzatish",
              text: "Har bir o'quvchining rivojlanishini detal ko'rib chiqish va shaxsiy tavsiyalar berish imkoniyati.",
              color: "bg-green-100",
            },
            {
              icon: <FaAward className="text-red-500 text-xl md:text-2xl" />,
              title: "Xalqaro sertifikatlar",
              text: "Dunyo bo'ylab tan olinadigan sertifikatlar bilan ta'lim olganingizni tasdiqlang.",
              color: "bg-red-100",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="flex items-start gap-4 bg-white rounded-xl md:rounded-2xl shadow-lg p-6 hover:-translate-y-1 transition-transform duration-300 border border-gray-100 group cursor-pointer"
            >
              <div
                className={`${item.color} p-3 md:p-4 rounded-xl group-hover:scale-110 transition-transform duration-300 cursor-default`}
              >
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 cursor-default">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base cursor-default">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto bg-white rounded-2xl md:rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100"
      >
        <motion.h2
          custom={0}
          variants={fadeUp}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center cursor-default"
        >
          Siz ham o'z karyerangizni{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-default">
            keyingi bosqichga
          </span>{" "}
          ko'tarmoqchimisiz?
        </motion.h2>

        <motion.p
          custom={1}
          variants={fadeUp}
          className="text-gray-600 text-center mb-8 max-w-2xl mx-auto cursor-default"
        >
          Bugun ro'yxatdan o'ting va 1000+ o'quvchi qatoriga qo'shiling.
          Birinchi dars bepul!
        </motion.p>

        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/register">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer bg-indigo-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold shadow-lg hover:bg-indigo-700 transition-colors flex items-center justify-center"
            >
              <FaRocket className="mr-2" /> Hoziroq Boshlash
            </motion.button>
          </Link>

          <Link to="/about-details">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer border border-indigo-600 text-indigo-600 px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold hover:bg-indigo-50 transition-colors"
            >
              Batafsil Ma'lumot
            </motion.button>
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default About;
