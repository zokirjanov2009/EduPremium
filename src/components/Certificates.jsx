import React from "react";
import { motion } from "framer-motion";

const Certificate = () => {
  // Sertifikat ma'lumotlari - hardcoded (o'zgartirish mumkin emas)
  const certificateData = {
    recipientName: "Azizbek Alimov",
    courseName: "React va Modern Frontend Dasturlash",
    completionDate: "2023-yil 20-dekabr",
    issuerName: "Digital Skills Center",
    credentialId: "DSC-REACT-2023-0875",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Orqa fon dekoratsiyasi */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-4 border-yellow-400 rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 border-4 border-yellow-400 rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-yellow-400 rounded-full"></div>
        </div>

        {/* Sertifikat chegarasi */}
        <div className="border-8 border-yellow-500 rounded-xl m-2">
          <div className="border-4 border-yellow-400 rounded-lg m-2">
            {/* Sertifikat kontenti */}
            <div className="py-12 px-8 md:px-16 relative">
              {/* Sertifikat sarlavhasi */}
              <div className="text-center mb-10">
                <motion.h1
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.7 }}
                  className="text-4xl md:text-5xl font-bold text-yellow-600 mb-2"
                >
                  SERTIFIKAT
                </motion.h1>
                <motion.p
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  className="text-lg text-gray-600"
                >
                  Ta'lim va Tajribani Tasdiqlovchi Hujjat
                </motion.p>
              </div>

              {/* Asosiy matn */}
              <div className="text-center mb-12">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.7 }}
                  className="text-xl text-gray-700 mb-8"
                >
                  Ushbu sertifikat quyidagi shaxsning
                </motion.p>

                <motion.h2
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.7 }}
                  className="text-3xl md:text-4xl font-semibold text-blue-800 mb-10 py-4 border-y-2 border-yellow-400"
                >
                  {certificateData.recipientName}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0, duration: 0.7 }}
                  className="text-xl text-gray-700 mb-6"
                >
                  quyidagi kursni muvaffaqiyatli tamomlaganligini tasdiqlaydi:
                </motion.p>

                <motion.h3
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.7 }}
                  className="text-2xl md:text-3xl font-medium text-purple-700 mb-4"
                >
                  {certificateData.courseName}
                </motion.h3>
              </div>

              {/* Sana va ID */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.7 }}
                className="flex flex-col md:flex-row justify-between items-center mb-10"
              >
                <div className="text-center mb-6 md:mb-0">
                  <p className="text-lg text-gray-600">Sana</p>
                  <p className="text-xl font-semibold text-gray-800">
                    {certificateData.completionDate}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-lg text-gray-600">Sertifikat ID</p>
                  <p className="text-xl font-semibold text-gray-800">
                    {certificateData.credentialId}
                  </p>
                </div>
              </motion.div>

              {/* Imzo qismi */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.7 }}
                className="text-center border-t-2 border-gray-200 pt-8"
              >
                <p className="text-xl font-semibold text-gray-800 mb-2">
                  {certificateData.issuerName}
                </p>
                <p className="text-gray-600">Rahbar</p>
                <div className="mt-6 mx-auto w-48 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600"></div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Qo'shimcha bezaklar */}
        <div className="absolute top-4 right-4 w-16 h-16">
          <svg viewBox="0 0 100 100" className="text-yellow-500">
            <path
              fill="currentColor"
              d="M50,5 L65,40 L100,40 L70,60 L85,95 L50,75 L15,95 L30,60 L0,40 L35,40 Z"
            />
          </svg>
        </div>

        <div className="absolute bottom-4 left-4 w-12 h-12">
          <svg viewBox="0 0 100 100" className="text-yellow-500">
            <path
              fill="currentColor"
              d="M50,5 L65,40 L100,40 L70,60 L85,95 L50,75 L15,95 L30,60 L0,40 L35,40 Z"
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
};

export default Certificate;
