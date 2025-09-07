import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MotionGraphics = () => {
  const navigate = useNavigate();
  const videos = [
    {
      id: 1,
      title: "Motion Grafika Asoslari va Dasturlar Tanlash",
      duration: "14:30",
    },
    {
      id: 2,
      title: "After Effects Interfeysi va Loyiha Sozlamalari",
      duration: "18:20",
    },
    {
      id: 3,
      title: "Keyframe Animation va Smooth Motion",
      duration: "22:45",
    },
    {
      id: 4,
      title: "Shape Layers va Vector Animatsiya",
      duration: "20:15",
    },
    {
      id: 5,
      title: "Matn Animatsiyasi va Text Presetlar",
      duration: "19:30",
    },
    {
      id: 6,
      title: "Masking va Track Matte Texnikasi",
      duration: "24:10",
    },
    {
      id: 7,
      title: "3D Space va Camera Harakatlari",
      duration: "26:40",
    },
    {
      id: 8,
      title: "Color Grading va Visual Effektlar",
      duration: "23:25",
    },
    {
      id: 9,
      title: "Expressionlar va Auto-animatsiya",
      duration: "28:50",
    },
    {
      id: 10,
      title: "Motion Tracking va Screen Replacement",
      duration: "25:15",
    },
    {
      id: 11,
      title: "Particle Systems va Visual Simulations",
      duration: "27:20",
    },
    {
      id: 12,
      title: "Professional Portfolio va Reel Yaratish",
      duration: "31:45",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-6 md:px-20 py-16">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          Orqaga qaytish
        </button>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
          Motion Grafika video darslar
        </h1>
        <p className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          12 ta qismli professional Motion Grafika kursi. After Effects,
          animatsiya texnikalari, visual effektlar va professional portfolio
          yaratish bo'yicha barcha ko'nikmalarni o'zlashtiring.
        </p>
      </motion.header>

      {/* Progress Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-12 max-w-4xl mx-auto"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Kurs davomiyligi
          </h2>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            5 soat 42 daqiqa
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full"
            style={{ width: "15%" }}
          ></div>
        </div>
        <p className="text-gray-600 mt-2">Siz kursning 15% ni tamomlagansiz</p>
      </motion.div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {videos.map((video, i) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer"
          >
            <div className="relative mb-4">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-200 rounded-xl flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
              <span className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                {video.duration}
              </span>
              {video.id === 1 && (
                <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs">
                  Boshlang
                </span>
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
              {video.id}. {video.title}
            </h3>
            <p className="text-gray-600 text-sm mt-2">
              Ushbu darsda siz {video.title.toLowerCase()} ni o'rganasiz...
            </p>
            <button className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-xl text-sm font-medium hover:from-blue-200 hover:to-purple-200 transition-all flex items-center justify-center">
              Darsni Boshlash
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Instructor Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mt-12 max-w-4xl mx-auto"
      >
        <div className="flex items-center">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80"
            alt="O'qituvchi"
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="text-xl font-semibold text-gray-800">
              Jasur Xasanov
            </h3>
            <p className="text-gray-600">Motion Designer & VFX Artist</p>
            <div className="flex items-center mt-1">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600 ml-2">4.9 (285 sharh)</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MotionGraphics;
