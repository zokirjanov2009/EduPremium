import React from "react";
import {
  FaCheckCircle,
  FaClock,
  FaCertificate,
  FaUserFriends,
  FaShieldAlt,
  FaMobileAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

const AboutDetails = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-6 md:px-20 py-16">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-10 mb-16"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
        >
          Platformamiz Haqida Batafsil
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
        >
          Bizning platforma haqida batafsil ma'lumot va afzalliklar
        </motion.p>
      </motion.header>

      {/* Platform Advantages */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto mb-20"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Platformamizning Afzalliklari
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: <FaCheckCircle className="text-green-500 text-2xl" />,
              title: "Qulay Narxlar",
              description:
                "Har bir hamyonbop kurslarimiz bilan sifatli ta'lim oling. To'lovni bo'lib-bo'lib ham amalga oshirishingiz mumkin.",
            },
            {
              icon: <FaClock className="text-blue-500 text-2xl" />,
              title: "Istalgan Vaqtda O'rganish",
              description:
                "Kurslarga kuningizning qulay vaqtida kirishingiz mumkin. Darslar arxivda saqlanadi.",
            },
            {
              icon: <FaCertificate className="text-yellow-500 text-2xl" />,
              title: "Xalqaro Sertifikat",
              description:
                "Kursni muvaffaqiyatli tamomlaganingizdan so'ng xalqaro miqyosda tan olinadigan sertifikat oling.",
            },
            {
              icon: <FaUserFriends className="text-purple-500 text-2xl" />,
              title: "Jamoa Bilang Ishlash",
              description:
                "Loyihalar orqali boshqa o'quvchilar bilan hamkorlik qilish va jamoa ish tajribasiga ega bo'ling.",
            },
            {
              icon: <FaShieldAlt className="text-red-500 text-2xl" />,
              title: "Kafolatlangan Natija",
              description:
                "Agar kurs sizga yoqmasa, 30 kun ichida pulingizni qaytarib olishingiz mumkin.",
            },
            {
              icon: <FaMobileAlt className="text-indigo-500 text-2xl" />,
              title: "Har Qanday Qurilmada",
              description:
                "Telefon, planshet yoki kompyuter - platformamiz barcha qurilmalarda mukammal ishlaydi.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-full bg-gray-100 mr-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
              </div>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>


      {/* FAQ Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto mb-20"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Ko'p Beriladigan Savollar
        </h2>

        <div className="space-y-6">
          {[
            {
              question: "Kurslar qancha vaqt davom etadi?",
              answer:
                "Kurslar o'rtacha 2-6 oy davom etadi. Har bir kursning davomiyligi uning mazmuniga bog'liq.",
            },
            {
              question: "Darslarga qanday kirish mumkin?",
              answer:
                "Ro'yxatdan o'tganingizdan so'ng, shaxsiy kabinetingizga kiring va istalgan kursni boshlashingiz mumkin.",
            },
            {
              question: "To'lovni qanday amalga oshirish mumkin?",
              answer:
                "To'lovni bank kartasi, elektron hamyon yoki bank orqali amalga oshirishingiz mumkin.",
            },
            {
              question: "Kursni tamomlaganimdan keyin nima bo'ladi?",
              answer:
                "Kursni muvaffaqiyatli tamomlaganingizdan so'ng, sizga xalqaro sertifikat beriladi va karyera maslahatlari taqdim etiladi.",
            },
          ].map((faq, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-600">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center max-w-4xl mx-auto bg-white rounded-3xl p-12 shadow-xl border border-gray-100"
      >
        <motion.h2
          custom={0}
          variants={fadeUp}
          className="text-4xl font-bold text-gray-900 mb-6"
        >
          Hozir{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            ro'yxatdan o'ting
          </span>
        </motion.h2>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto"
        >
          Birinchi dars bepul! O'z karyerangizni rivojlantirishni hozir
          boshlang.
        </motion.p>
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/register"
            className="bg-indigo-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-indigo-700 transition-colors flex items-center justify-center"
          >
            Ro'yxatdan O'tish
          </Link>
          <Link
            to="/"
            className="border border-indigo-600 text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-indigo-50 transition-colors"
          >
            Bosh Sahifa
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default AboutDetails;
