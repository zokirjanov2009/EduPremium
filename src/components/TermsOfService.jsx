import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaFileContract,
  FaExclamationTriangle,
  FaUserCheck,
  FaBan,
  FaMoneyBillWave,
  FaGavel,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const TermsOfService = () => {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (sectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const termsSections = [
    {
      id: "account-terms",
      icon: <FaUserCheck className="text-blue-500 text-xl" />,
      title: "Hisob Qaydnomasi Shartlari",
      content:
        "Platformadan foydalanish uchun siz kamida 13 yoshda bo'lishingiz kerak. Hisob qaydnomangiz uchun to'g'ri va to'liq ma'lumotlarni taqdim etishingiz shart. Bitta shaxs faqat bitta hisob qaydnomasiga ega bo'lishi mumkin.",
    },
    {
      id: "content-usage",
      icon: <FaFileContract className="text-purple-500 text-xl" />,
      title: "Kontentdan Foydalanish",
      content:
        "Platformadagi barcha darsliklar, videolar va materiallar EduPremium kompaniyasining mulki hisoblanadi. Ularni tijorat maqsadlarida tarqatish, ko'paytirish yoki qayta ishlash taqiqlanadi. Shaxsiy o'qish maqsadlarida foydalanishga ruxsat beriladi.",
    },
    {
      id: "prohibited-activities",
      icon: <FaBan className="text-red-500 text-xl" />,
      title: "Taqiqlangan Harakatlar",
      content:
        "Platformani buzish, xavfsizlik tizimini aylantirish o'tkazish, spam yuborish, virusli dasturlarni tarqatish, noto'g'ri ma'lumotlarni tarqatish va boshqa foydalanuvchilarga zarar yetkazish mumkin bo'lgan harakatlar qat'iyan taqiqlanadi.",
    },
    {
      id: "payment-terms",
      icon: <FaMoneyBillWave className="text-green-500 text-xl" />,
      title: "To'lov Shartlari",
      content:
        "Barcha kurslar uchun to'lovlar oldindan amalga oshiriladi. To'lov qaytarilishi faqat 14 kun ichida so'ralganda va darslarning 20% dan kam qismi ko'rilgan bo'lsagina amalga oshiriladi. Aks holda to'lov qaytarilmaydi.",
    },
    {
      id: "termination",
      icon: <FaGavel className="text-amber-500 text-xl" />,
      title: "Xizmatlarni Tugatish",
      content:
        "Biz har qanday vaqtda, har qanday sababga ko'ra, oldindan ogohlantirmasdan, xizmatlarimizni tugatish huquqini o'zimizda saqlaymiz. Shartlarni buzgan foydalanuvchilarning hisoblari ogohlantirishsiz bloklanishi mumkin.",
    },
    {
      id: "liability",
      icon: <FaExclamationTriangle className="text-indigo-500 text-xl" />,
      title: "Javobgarlik Cheklovi",
      content:
        "EduPremium platformasi va uning xodimlari foydalanuvchilarning platformadan noto'g'ri foydalanishi natijasida yuzaga kelgan to'g'ridan-to'g'ri yoki bilvosita zararlar uchun javobgar emas. Foydalanuvchilar o'z parollarini himoya qilish uchun javobgardir.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <motion.div
            custom={0}
            variants={fadeUp}
            className="inline-flex items-center justify-center bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full mb-6 text-sm md:text-base cursor-pointer"
          >
            <FaFileContract className="mr-2" />
            <span>Qonuniy Hujjatlar</span>
          </motion.div>
          <motion.h1
            custom={1}
            variants={fadeUp}
            className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4 cursor-default h-15"
          >
            Foydalanish Shartlari
          </motion.h1>
          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed cursor-default"
          >
            EduPremium platformasidan foydalanishdan oldin ushbu Foydalanish
            shartlari bilan tanishib chiqishingizni so'raymiz. Platformadan
            foydalanish ushbu shartlarni qabul qilganingizni anglatadi.
          </motion.p>
          <motion.p
            custom={3}
            variants={fadeUp}
            className="text-sm text-gray-500 mt-4 cursor-default"
          >
            Oxirgi yangilanish: 15-noyabr, 2023
          </motion.p>
        </motion.header>

        {/* Important Notice */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8"
        >
          <div className="flex items-start">
            <FaExclamationTriangle className="text-yellow-500 text-xl mt-1 mr-4 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2 cursor-default">
                Muhim Eslatma
              </h3>
              <p className="text-yellow-700 cursor-default">
                Iltimos, ushbu shartlarni diqqat bilan o'qib chiqing.
                Platformadan foydalanish bilan siz ushbu shartlarga rozi
                ekanligingizni va ularga rioya qilishga va'da berganingizni tan
                olasiz. Agar siz ushbu shartlarga rozi bo'lmasangiz,
                platformadan foydalanmang.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12"
        >
          <div className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 cursor-default">
              Kirish
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed cursor-default">
              Quyidagi Foydalanish shartlari ("Shartlar") sizning EduPremium
              veb-sayti va platformasidan foydalanishingizni tartibga soladi.
              Ushbu Shartlar siz va EduPremium o'rtasidagi shartnomani tashkil
              etadi. Iltimos, diqqat bilan o'qing.
            </p>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
              <p className="text-gray-700 cursor-default">
                <strong>Eslatma:</strong> Biz ushbu Shartlarni vaqt-vaqti bilan
                yangilashimiz mumkin. Yangilangan Shartlar platformada e'lon
                qilingan paytdan kuchga kiradi. Yangilanishlardan xabardor
                bo'lish uchun ushbu sahifani muntazam tekshirib turishingizni
                tavsiya etamiz.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Accordion Sections */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-4 mb-12"
        >
          {termsSections.map((section, index) => (
            <motion.div
              key={section.id}
              custom={index}
              variants={fadeUp}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-all duration-300 cursor-pointer"
              onClick={() => toggleSection(section.id)}
            >
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center">
                  <div className="mr-4">{section.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {section.title}
                  </h3>
                </div>
                <div className="text-gray-400">
                  {openSections[section.id] ? (
                    <FaChevronUp />
                  ) : (
                    <FaChevronDown />
                  )}
                </div>
              </div>

              {openSections[section.id] && (
                <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                  <p className="text-gray-700 leading-relaxed cursor-default">
                    {section.content}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Agreement Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4 cursor-default">
            Qabul Qilish
          </h2>
          <p className="text-gray-700 mb-6 cursor-default">
            Platformadan foydalanish orqali siz ushbu Foydalanish shartlariga
            rozi ekanligingizni va ularga rioya qilishga va'da berganingizni tan
            olasiz.
          </p>
          <div className="bg-green-50 p-4 rounded-lg border border-green-200 max-w-md mx-auto">
            <p className="text-green-800 font-medium cursor-default">
              Agar siz ushbu shartlarga rozi bo'lmasangiz, iltimos, platformadan
              foydalanmang.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;
