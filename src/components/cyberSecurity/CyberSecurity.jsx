import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

const course = [
  {
    id: 1,
    title: "Ethical Hacking",
    link: "ethical-hacking",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kalilinux/kalilinux-original.svg",
    level: "Murakkab",
  },
  {
    id: 2,
    title: "Cryptography",
    link: "cryptography",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/openssl/openssl-original.svg",
    level: "O'rta",
  },
];

const Cybersecurity = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredCourses =
    filter === "all"
      ? course
      : course.filter((course) => course.level.toLowerCase().includes(filter));

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50 px-6 md:px-20 py-16">
      {/* Header */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center mb-16"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-gray-700 to-red-600 bg-clip-text text-transparent mb-6"
        >
          Kiberxavfsizlik Kurslari
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
        >
          Tizimlarni xackerlik hujumlaridan himoya qilish, zaifliklarni aniqlash
          va xavfsizlik protokollarini o'rnatishni o'rganing.
        </motion.p>

        {/* Filter buttons */}
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap justify-center mt-8 gap-2"
        >
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "all"
                ? "bg-gray-700 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Hammasi
          </button>
          <button
            onClick={() => setFilter("boshlang'ich")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "boshlang'ich"
                ? "bg-green-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Boshlang'ich
          </button>
          <button
            onClick={() => setFilter("o'rta")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "o'rta"
                ? "bg-yellow-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            O'rta
          </button>
          <button
            onClick={() => setFilter("murakkab")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "murakkab"
                ? "bg-red-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Murakkab
          </button>
        </motion.div>
      </motion.header>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {filteredCourses.map((course, i) => (
          <motion.div
            key={course.id}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
            className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 group cursor-pointer relative overflow-hidden"
            onClick={() => setSelectedCourse(course)}
          >
            <div className="absolute top-0 right-0 w-24 h-24 -mr-6 -mt-6 bg-gradient-to-br from-gray-50 to-red-50 rounded-full"></div>

            <div className="flex justify-center mb-4 relative z-10">
              <div
                className={`bg-gradient-to-br ${course.color} h-20 w-20 rounded-2xl flex items-center justify-center p-3 shadow-md`}
              >
                <img
                  src={course.logo}
                  alt={course.title}
                  className="w-12 h-12 object-contain"
                  style={{
                    filter:
                      course.logoBg === "white"
                        ? "brightness(0) invert(1)"
                        : course.logoBg === "dark"
                        ? "brightness(0)"
                        : "none",
                  }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg";
                  }}
                />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-gray-700 transition-colors relative z-10">
              {course.title}
            </h3>
            <button
              onClick={() => navigate(`/course/${course.link}`)}
              className="mt-4 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-700 hover:text-white transition-colors relative z-10"
            >
              Ko'rish
            </button>
          </motion.div>
        ))}
      </div>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mt-16 bg-gradient-to-r from-gray-700 to-red-600 rounded-2xl p-8 md:p-12 text-white shadow-xl max-w-6xl mx-auto"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Kiberxavfsizlik Mutaxassisi Bo'ling
        </h2>
        <p className="text-gray-100 mb-6 max-w-2xl mx-auto">
          Zamonaviy xavfsizlik tahdidlariga qarshi kurashish, tizimlarni himoya
          qilish va kompaniyalarni kiberhujumlardan saqlash ko'nikmalarini
          egallang.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-gray-700 px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center mx-auto"
        >
          Bepul Darsni Ko'rish
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 ml-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
              clipRule="evenodd"
            />
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Cybersecurity;
