import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaLock,
  FaUserShield,
  FaDatabase,
  FaCookie,
  FaEye,
  FaKey,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const PrivacyPolicy = () => {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (sectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const privacySections = [
    {
      id: "data-collection",
      icon: <FaDatabase className="text-blue-500 text-xl" />,
      title: "Ma'lumotlarni Yig'ish",
      content:
        "Biz quyidagi ma'lumotlarni yig'amiz: ism-familiya, elektron pochta manzili, telefon raqami, foydalanuvchi nomi va parol. Qo'shimcha ma'lumotlar profilni to'ldirish jarayonida to'planishi mumkin.",
    },
    {
      id: "data-usage",
      icon: <FaEye className="text-purple-500 text-xl" />,
      title: "Ma'lumotlardan Foydalanish",
      content:
        "Yig'ilgan ma'lumotlar platformadan foydalanishni ta'minlash, xizmatlarimizni takomillashtirish, foydalanuvchilar bilan bog'lanish va yangiliklar haqida xabardor qilish uchun ishlatiladi.",
    },
    {
      id: "data-protection",
      icon: <FaLock className="text-green-500 text-xl" />,
      title: "Ma'lumotlarni Himoya Qilish",
      content:
        "Biz ma'lumotlaringizni xavfsiz saqlash uchun zamonaviy shifrlash usullaridan foydalanamiz. Ma'lumotlarimiz xavfsizlik serverlarida saqlanadi va uchinchi shaxslar bilan baham ko'rilmaydi.",
    },
    {
      id: "cookies",
      icon: <FaCookie className="text-amber-500 text-xl" />,
      title: "Cookie Fayllari",
      content:
        "Saytimiz foydalanuvchilar tajribasini yaxshilash uchun cookie fayllaridan foydalanadi. Cookie fayllari sizning brauzeringizda saqlanadi va saytga kelganingizda avtomatik yuklanadi.",
    },
    {
      id: "user-rights",
      icon: <FaUserShield className="text-red-500 text-xl" />,
      title: "Foydalanuvchi Huquqlari",
      content:
        "Siz o'zingizning shaxsiy ma'lumotlaringizni ko'rish, tahrirlash yoki o'chirish huquqiga egasiz. Shuningdek, ma'lumotlaringizning qanday ishlatilayotganini bilish huquqingiz mavjud.",
    },
    {
      id: "policy-changes",
      icon: <FaShieldAlt className="text-indigo-500 text-xl" />,
      title: "Siyosat O'zgarishlari",
      content:
        "Maxfiylik siyosatimiz vaqt o'tishi bilan yangilanishi mumkin. Har qanday o'zgarishlar haqida sizni elektron pochta orqali xabardor qilamiz yoki saytda e'lon qilamiz.",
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
            <FaShieldAlt className="mr-2" />
            <span>Maxfiylik va Xavfsizlik</span>
          </motion.div>
          <motion.h1
            custom={1}
            variants={fadeUp}
            className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4 cursor-default h-15"
          >
            Maxfiylik Siyosati
          </motion.h1>
          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed cursor-default"
          >
            Bizning platformamizda sizning ma'lumotlaringizning xavfsizligi va
            maxfiyligi bizning ustuvor vazifamizdir. Quyida biz
            ma'lumotlaringizni qanday to'plashimiz, himoya qilishimiz va
            ishlatishimiz haqida batafsil ma'lumot olishingiz mumkin.
          </motion.p>
          <motion.p
            custom={3}
            variants={fadeUp}
            className="text-sm text-gray-500 mt-4 cursor-default"
          >
            Oxirgi yangilanish: 15-noyabr, 2023
          </motion.p>
        </motion.header>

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
              EduPremium ("biz", "bizga", "bizning") foydalanuvchilarimizning
              shaxsiy ma'lumotlarini himoya qilishga jiddiy yondashamiz. Ushbu
              Maxfiylik siyosati bizning veb-saytimiz va xizmatlarimizdan
              foydalanganda ma'lumotlaringizni qanday to'plashimiz,
              ishlatishimiz, saqlashimiz va himoya qilishimizni tavsiflaydi.
            </p>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6">
              <div className="flex items-start">
                <FaKey className="text-blue-500 text-xl mt-1 mr-3" />
                <p className="text-blue-800 cursor-default">
                  <strong>Mahfiylik kafolati:</strong> Biz sizning shaxsiy
                  ma'lumotlaringizni hech qachon reklama beruvchilar yoki
                  uchinchi tomonlar bilan sotmaymiz yoki baham ko'rmaymiz.
                </p>
              </div>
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
          {privacySections.map((section, index) => (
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

        {/* Contact Information */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4 cursor-default">
            Savollaringiz Bormi?
          </h2>
          <p className="text-gray-700 mb-6 cursor-default">
            Agar maxfiylik siyosatimiz yoki ma'lumotlaringizni qanday
            ishlatishimiz haqida savollaringiz bo'lsa, quyidagi manzillar orqali
            biz bilan bog'lanishingiz mumkin.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:privacy@edupremium.uz"
              className="inline-flex items-center justify-center bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Elektron Pochta
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors cursor-pointer"
            >
              Kontakt Sahifasi
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
