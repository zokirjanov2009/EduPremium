import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ComputerVision = () => {
  const navigate = useNavigate();
  const videos = [
    {
      id: 1,
      title: "Kompyuter ko'rishga kirish va asosiy tushunchalar",
      duration: "16:45",
    },
    {
      id: 2,
      title: "Rasmni qayta ishlash va filtrlash",
      duration: "18:30",
    },
    {
      id: 3,
      title: "Tasvirni segmentatsiya qilish",
      duration: "20:15",
    },
    {
      id: 4,
      title: "Ob'ektlarni aniqlash (Object Detection)",
      duration: "22:40",
    },
    {
      id: 5,
      title: "CNN (Convolutional Neural Networks) asoslari",
      duration: "24:20",
    },
    {
      id: 6,
      title: "Yuzni aniqlash va tahlil qilish",
      duration: "19:55",
    },
    {
      id: 7,
      title: "Pozani aniqlash (Pose Estimation)",
      duration: "21:30",
    },
    {
      id: 8,
      title: "Tasvirni klassifikatsiya qilish",
      duration: "23:10",
    },
    {
      id: 9,
      title: "GAN (Generative Adversarial Networks)",
      duration: "25:45",
    },
    {
      id: 10,
      title: "Tasvirni segmentatsiya qilish (Image Segmentation)",
      duration: "22:15",
    },
    {
      id: 11,
      title: "OpenCV va Python bilan ishlash",
      duration: "26:30",
    },
    {
      id: 12,
      title: "Real vaqt rejimida kompyuter ko'rish loyihalari",
      duration: "28:20",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 px-6 md:px-20 py-16">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6 transition-colors"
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

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-6">
          Kompyuter Ko'rish
        </h1>
        <p className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          12 ta qismli Kompyuter Ko'rish bo'yicha to'liq kurs. Tasvirni qayta
          ishlash, ob'ektlarni aniqlash, CNN va zamonaviy kompyuter ko'rish
          texnologiyalarini professional darajada o'rganing va real loyihalarda
          qo'llang.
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
          <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
            6 soat 15 daqiqa
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-indigo-500 to-blue-500 h-4 rounded-full"
            style={{ width: "20%" }}
          ></div>
        </div>
        <p className="text-gray-600 mt-2">Siz kursning 20% ni tamomlagansiz</p>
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
              <div className="aspect-video bg-gradient-to-br from-indigo-100 to-blue-200 rounded-xl flex items-center justify-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white">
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
              {video.id > 8 && (
                <span className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-xs">
                  Advanced
                </span>
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
              {video.id}. {video.title}
            </h3>
            <p className="text-gray-600 text-sm mt-2">
              Ushbu darsda siz {video.title.toLowerCase()} ni o'rganasiz...
            </p>
            <button className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-700 rounded-xl text-sm font-medium hover:from-indigo-200 hover:to-blue-200 transition-all flex items-center justify-center">
              {video.id <= 3 ? "Qayta ko'rish" : "Darsni ko'rish"}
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
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80"
            alt="O'qituvchi"
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="text-xl font-semibold text-gray-800">
              Azizbek Ismoilov
            </h3>
            <p className="text-gray-600">
              Computer Vision Mutaxassisi & ML Muhandisi
            </p>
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
              <span className="text-gray-600 ml-2">4.9 (450 sharh)</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ComputerVision;
