import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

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
    title: "React Native",
    link: "react-native",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    level: "O'rta",
  },
  {
    id: 2,
    title: "Flutter",
    link: "flutter",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    level: "Boshlang'ich",
  },
  {
    id: 3,
    title: "Android (Java)",
    link: "android-java",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
    level: "Murakkab",
  },
  {
    id: 4,
    title: "iOS Development",
    link: "ios-development",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
    level: "Murakkab",
  },
];

const Mobile = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredCourses =
    filter === "all"
      ? course
      : course.filter((course) => course.level.toLowerCase().includes(filter));

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 px-6 md:px-20 py-16">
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
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6"
        >
          Mobil Dasturlash Kurslari
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
        >
          iOS va Android platformalari uchun zamonaviy mobil ilovalar yaratishni
          o'rganing.
        </motion.p>

        {/* Filter buttons */}
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap justify-center mt-8 gap-2"
        >
          <button
            onClick={() => setFilter("all")}
            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "all"
                ? "bg-purple-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Hammasi
          </button>
          <button
            onClick={() => setFilter("boshlang'ich")}
            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "boshlang'ich"
                ? "bg-green-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Boshlang'ich
          </button>
          <button
            onClick={() => setFilter("o'rta")}
            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "o'rta"
                ? "bg-yellow-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            O'rta
          </button>
          <button
            onClick={() => setFilter("murakkab")}
            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all ${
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
            <div className="absolute top-0 right-0 w-24 h-24 -mr-6 -mt-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-full"></div>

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
                        : "none",
                  }}
                />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-purple-600 transition-colors relative z-10">
              {course.title}
            </h3>
            <button
              onClick={() => navigate(`/course/${course.link}`)}
              className="cursor-pointer mt-4 px-4 py-2 bg-purple-100 text-purple-600 rounded-xl text-sm font-medium hover:bg-purple-600 hover:text-white transition-colors relative z-10"
            >
              Ko'rish
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Mobile;
