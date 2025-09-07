import React, { useState } from "react";
import { FaPaperPlane, FaCheckCircle, FaArrowLeft } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const MentorApplication = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    specialty: "",
    experience: "",
    linkedin: "",
    portfolio: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Telegram botga xabar yuborish funksiyasi
  const sendApplicationToTelegram = async (applicationData) => {
    const botToken = "8343626051:AAFiNc7adqFjyPPFatjwF7NmfYSVczWWqjE";
    const chatId = "8021902374";

    const text = `🎓 *Yangi Mentorlik Arizasi* 🎓

👤 *Ism Familiya:* ${applicationData.name}
📧 *Email:* ${applicationData.email}
🎯 *Mutaxassislik:* ${applicationData.specialty}
⏳ *Tajriba:* ${applicationData.experience}

🔗 *LinkedIn:* ${applicationData.linkedin || "Ko'rsatilmagan"}
💼 *Portfolio:* ${applicationData.portfolio || "Ko'rsatilmagan"}

📝 *Xabar:*
${applicationData.message}

⏰ *Ariza vaqti:* ${new Date().toLocaleString("uz-UZ")}`;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: text,
            parse_mode: "Markdown",
          }),
        }
      );

      const data = await response.json();
      return data.ok;
    } catch (error) {
      console.error("Telegram xabar yuborishda xatolik:", error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Telegramga xabar yuborish
      const telegramSuccess = await sendApplicationToTelegram(formData);

      if (telegramSuccess) {
        console.log("Ariza Telegramga muvaffaqiyatli yuborildi");
      } else {
        console.log("Telegramga xabar yuborish muvaffaqiyatsiz tugadi");
      }

      // Formani tozalash
      setFormData({
        name: "",
        email: "",
        specialty: "",
        experience: "",
        linkedin: "",
        portfolio: "",
        message: "",
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error("Ariza yuborishda xatolik:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // Mutaxassislik sohalari
  const specialties = {
    "": "Tanlang",
    frontend: "Frontend Dasturlash",
    backend: "Backend Dasturlash",
    mobile: "Mobil Dasturlash",
    data: "Ma'lumotlar Tahlili",
    design: "Dizayn",
    marketing: "Marketing",
    other: "Boshqa",
  };

  // Tajriba muddatlari
  const experiences = {
    "": "Tanlang",
    "0-1": "0-1 yil",
    "1-3": "1-3 yil",
    "3-5": "3-5 yil",
    "5+": "5+ yil",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-6 md:px-20 py-16">
      <div className="max-w-2xl mx-auto">
        {/* Orqaga qaytish tugmasi */}
        <Link
          to="/mentors"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-8 font-medium"
        >
          <FaArrowLeft className="mr-2" />
          Mentorlar sahifasiga qaytish
        </Link>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          {isSubmitted ? (
            <div className="text-center py-8">
              <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Arizangiz Qabul Qilindi!
              </h1>
              <p className="text-gray-600 mb-6">
                Tez orada siz bilan bog'lanamiz. Rahmat!
              </p>
              <Link
                to="/mentors"
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Mentorlar sahifasiga qaytish
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Mentorlikka Ariza
              </h1>
              <p className="text-gray-600 mb-8">
                Quyidagi formani to'ldiring va biz siz bilan tez orada
                bog'lanamiz.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ism Familiya *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="Ismingiz va familiyangiz"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email manzil *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="siz@example.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mutaxassislik sohasi *
                    </label>
                    <select
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    >
                      {Object.entries(specialties).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tajriba muddati *
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    >
                      {Object.entries(experiences).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    LinkedIn Profilingiz
                  </label>
                  <input
                    type="url"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="https://linkedin.com/in/siz"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Portfolio yoki GitHub
                  </label>
                  <input
                    type="url"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="https://github.com/siz"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nima uchun mentor bo'lishni xohlaysiz? *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="O'z tajribangizni boshqalar bilan ulashish niyatingiz haqida gapirib bering..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors flex items-center justify-center ${
                    isSubmitting
                      ? "bg-indigo-400 cursor-not-allowed"
                      : "bg-indigo-600 hover:bg-indigo-700 cursor-pointer"
                  } text-white`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Yuborilmoqda...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="mr-2" />
                      Ariza Yuborish
                    </>
                  )}
                </button>

                <p className="text-sm text-gray-500 text-center">
                  * Belgilangan maydonlarni to'ldirish majburiy
                </p>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MentorApplication;
