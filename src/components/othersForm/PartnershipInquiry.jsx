import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaHandshake,
  FaUser,
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaPaperclip,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";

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

const PartnershipInquiry = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    position: "",
    email: "",
    phone: "",
    partnershipType: "",
    message: "",
    attachment: null,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      attachment: e.target.files[0],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Bu yerda formani yuborish logikasi bo'ladi
    console.log("Form data:", formData);
    setIsSubmitted(true);

    // 3 soniyadan keyin bosh sahifaga qaytish
    setTimeout(() => {
      navigate("/");
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 flex items-center justify-center px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={scaleIn}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12 max-w-md w-full text-center"
        >
          <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Taklifingiz Qabul Qilindi!
          </h2>
          <p className="text-gray-600 mb-6">
            Hamkorlik taklifingiz uchun tashakkur. Tez orada siz bilan
            bog'lanamiz.
          </p>
          <p className="text-sm text-gray-500">
            Bosh sahifaga yo'naltirilmoqdasiz...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-4 md:px-8 lg:px-20 py-12">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-8 md:pt-12 mb-8"
      >
        <motion.button
          onClick={() => navigate(-1)}
          custom={0}
          variants={fadeUp}
          className="inline-flex items-center justify-center text-indigo-600 hover:text-indigo-800 mb-6 transition-colors cursor-pointer"
        >
          <FaArrowLeft className="mr-2" />
          <span>Ortga qaytish</span>
        </motion.button>

        <motion.div
          custom={1}
          variants={fadeUp}
          className="inline-flex items-center justify-center bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full mb-4 text-sm md:text-base cursor-pointer"
        >
          <FaHandshake className="mr-2" />
          <span>Hamkorlik Taklifi</span>
        </motion.div>

        <motion.h1
          custom={2}
          variants={fadeUp}
          className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4 cursor-default"
        >
          Hamkorlik Taklifingizni Yuboring
        </motion.h1>

        <motion.p
          custom={3}
          variants={fadeUp}
          className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed cursor-default"
        >
          Quyidagi formani to'ldiring va biz siz bilan tez orada bog'lanamiz.
          Hamkorlik imkoniyatlari haqida suhbatlashamiz.
        </motion.p>
      </motion.header>

      {/* Form Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md p-6 md:p-8 mb-12"
      >
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <motion.div custom={0} variants={fadeUp}>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Ism Familiya *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-gray-400" />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="Ismingiz va familiyangiz"
                />
              </div>
            </motion.div>

            <motion.div custom={1} variants={fadeUp}>
              <label
                htmlFor="company"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Kompaniya Nomi *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaBuilding className="text-gray-400" />
                </div>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="Kompaniyangiz nomi"
                />
              </div>
            </motion.div>

            <motion.div custom={2} variants={fadeUp}>
              <label
                htmlFor="position"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Lavozimingiz
              </label>
              <input
                type="text"
                id="position"
                name="position"
                value={formData.position}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="Lavozimingiz"
              />
            </motion.div>

            <motion.div custom={3} variants={fadeUp}>
              <label
                htmlFor="partnershipType"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Hamkorlik Turi *
              </label>
              <select
                id="partnershipType"
                name="partnershipType"
                value={formData.partnershipType}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              >
                <option value="">Tanlang</option>
                <option value="talent">Talantlar jalb qilish</option>
                <option value="training">Maxsus treninglar</option>
                <option value="project">Loyiha hamkorligi</option>
                <option value="sponsorship">Sponsorlik</option>
                <option value="other">Boshqa</option>
              </select>
            </motion.div>

            <motion.div custom={4} variants={fadeUp}>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Elektron Pochta *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="siz@kompaniya.uz"
                />
              </div>
            </motion.div>

            <motion.div custom={5} variants={fadeUp}>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Telefon Raqam
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaPhone className="text-gray-400" />
                </div>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="+998 XX XXX XX XX"
                />
              </div>
            </motion.div>
          </div>

          <motion.div custom={6} variants={fadeUp} className="mb-6">
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Taklifingiz Haqida *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              placeholder="Hamkorlik taklifingizni batafsil bayon eting..."
            />
          </motion.div>

          <motion.div custom={7} variants={fadeUp} className="mb-8">
            <label
              htmlFor="attachment"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Qo'shimcha Fayl (agar mavjud bo'lsa)
            </label>
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="attachment"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <FaPaperclip className="text-gray-400 text-2xl mb-2" />
                  <p className="text-sm text-gray-500">
                    Faylni bu yerga torting yoki
                  </p>
                  <p className="text-sm text-gray-500">
                    <span className="font-semibold text-indigo-600">
                      Yuklash
                    </span>{" "}
                    uchun bosing
                  </p>
                </div>
                <input
                  id="attachment"
                  name="attachment"
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>
            {formData.attachment && (
              <p className="text-sm text-gray-600 mt-2">
                Tanlangan fayl: {formData.attachment.name}
              </p>
            )}
          </motion.div>

          <motion.div custom={8} variants={fadeUp} className="text-center">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center mx-auto cursor-pointer"
            >
              Taklifni Yuborish <FaHandshake className="ml-2" />
            </button>
          </motion.div>
        </form>
      </motion.section>

      {/* Info Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto bg-indigo-50 rounded-2xl p-6 md:p-8 mb-12"
      >
        <motion.h2
          custom={0}
          variants={fadeUp}
          className="text-2xl font-bold text-gray-900 mb-6 text-center"
        >
          Hamkorlik Jarayoni
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: "1",
              title: "Taklif Yuborish",
              description: "Formani to'ldiring va taklifingizni yuboring",
            },
            {
              step: "2",
              title: "Dastlabki Muhokama",
              description:
                "Biz siz bilan bog'lanamiz va taklifingizni muhokama qilamiz",
            },
            {
              step: "3",
              title: "Hamkorlik Kelishuvi",
              description: "Kelishuvga erishilgach, hamkorlikni boshlaymiz",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              custom={i + 1}
              variants={fadeUp}
              className="bg-white p-6 rounded-xl text-center"
            >
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-lg font-bold mb-4 mx-auto">
                {item.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contact Info */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto text-center mb-12"
      >
        <motion.h2
          custom={0}
          variants={fadeUp}
          className="text-2xl font-bold text-gray-900 mb-4"
        >
          Qo'shimcha Savollar?
        </motion.h2>
        <motion.p custom={1} variants={fadeUp} className="text-gray-600 mb-6">
          Quyidagi kontaktlar orqali biz bilan bog'lanishingiz mumkin
        </motion.p>
        <motion.div
          custom={2}
          variants={fadeUp}
          className="inline-flex flex-col sm:flex-row gap-4"
        >
          <a
            href="mailto:partnership@example.uz"
            className="text-indigo-600 hover:text-indigo-800 font-medium"
          >
            partnership@example.uz
          </a>
          <a
            href="tel:+998901234567"
            className="text-indigo-600 hover:text-indigo-800 font-medium"
          >
            +998 90 123 45 67
          </a>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default PartnershipInquiry;
