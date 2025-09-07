import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaHandshake,
  FaUsers,
  FaGlobe,
  FaRocket,
  FaLightbulb,
  FaChartLine,
  FaArrowRight,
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

const Partners = () => {
  const navigate = useNavigate();

  const partners = [
    {
      name: "Google",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      description: "Global texnologiya giganti",
      since: "2020",
      projects: "12+ loyiha",
    },
    {
      name: "Microsoft",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      description: "Dunyo lider dasturiy ta'minot kompaniyasi",
      since: "2019",
      projects: "8+ loyiha",
    },
    {
      name: "Amazon",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      description: "Dunyo lider bulut va e-commerce kompaniyasi",
      since: "2021",
      projects: "6+ loyiha",
    },
    {
      name: "Tesla",
      logo: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
      description: "Innovatsion elektromobil ishlab chiqaruvchi",
      since: "2022",
      projects: "4+ loyiha",
    },
    {
      name: "Spotify",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
      description: "Dunyo lider musiqiy striming platformasi",
      since: "2021",
      projects: "5+ loyiha",
    },
    {
      name: "Netflix",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      description: "Global video striming xizmati",
      since: "2020",
      projects: "7+ loyiha",
    },
    {
      name: "Uzbekistan Airways",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Uzbekistan_Airways_logo.svg",
      description: "Milliy aviakompaniya",
      since: "2022",
      projects: "3+ loyiha",
    },
    {
      name: "Uztelecom",
      logo: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Uztelecom_logo.png",
      description: "Yetakchi telekommunikatsiya kompaniyasi",
      since: "2021",
      projects: "5+ loyiha",
    },
  ];

  const partnershipBenefits = [
    {
      icon: <FaUsers className="text-2xl text-indigo-600" />,
      title: "Talent Pool",
      description: "Eng yaxshi talantlar bilan tanishing va ularni jalb qiling",
    },
    {
      icon: <FaRocket className="text-2xl text-purple-600" />,
      title: "Innovatsion Loyihalar",
      description:
        "Yangi texnologiyalar va innovatsion loyihalarda ishtirok eting",
    },
    {
      icon: <FaChartLine className="text-2xl text-green-600" />,
      title: "Marketing Imkoniyatlari",
      description: "Branding va marketing imkoniyatlaridan foydalaning",
    },
    {
      icon: <FaLightbulb className="text-2xl text-yellow-600" />,
      title: "Maslahat va Ekspertiza",
      description: "Industry ekspertlaridan maslahat va yordam oling",
    },
  ];

  const handlePartnershipInquiry = () => {
    navigate("/partnership");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-4 md:px-8 lg:px-20 py-12">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-8 md:pt-12 mb-12 md:mb-16"
      >
        <motion.div
          custom={0}
          variants={fadeUp}
          className="inline-flex items-center justify-center bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full mb-4 text-sm md:text-base cursor-pointer"
        >
          <FaHandshake className="mr-2" />
          <span>Strategik Hamkorlik</span>
        </motion.div>
        <motion.h1
          custom={1}
          variants={fadeUp}
          className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4 cursor-default"
        >
          Bizning Hamkorlarimiz
        </motion.h1>
        <motion.p
          custom={2}
          variants={fadeUp}
          className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed cursor-default"
        >
          Dunyoning yetakchi kompaniyalari bilan hamkorlikda sifatli ta'lim va
          innovatsion loyihalarni amalga oshiramiz
        </motion.p>
      </motion.header>

      {/* Stats Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center max-w-6xl mx-auto mb-12 md:mb-16"
      >
        {[
          {
            value: "50+",
            label: "Hamkor Kompaniyalar",
            icon: <FaHandshake className="text-indigo-500 text-xl" />,
          },
          {
            value: "100+",
            label: "Hamkorlik Loyihalari",
            icon: <FaRocket className="text-blue-500 text-xl" />,
          },
          {
            value: "1000+",
            label: "Ishga Joylashgan",
            icon: <FaUsers className="text-green-500 text-xl" />,
          },
          {
            value: "15+",
            label: "Davlatlar",
            icon: <FaGlobe className="text-purple-500 text-xl" />,
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={scaleIn}
            className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition-all duration-300 border border-gray-100 cursor-pointer"
          >
            <div className="flex justify-center text-xl mb-3">{item.icon}</div>
            <h3 className="text-2xl font-bold text-gray-900 cursor-default">
              {item.value}
            </h3>
            <p className="text-gray-600 mt-1 text-xs md:text-sm cursor-default">
              {item.label}
            </p>
          </motion.div>
        ))}
      </motion.section>

      {/* Partners Grid */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto mb-16"
      >
        <motion.div custom={0} variants={fadeUp} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 cursor-default">
            Hamkor Kompaniyalarimiz
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto cursor-default">
            Biz bilan hamkorlik qilayotgan dunyoning yetakchi texnologiya
            kompaniyalari
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {partners.map((partner, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-all duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className="mb-4">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-16 mx-auto object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 cursor-pointer">
                {partner.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3 cursor-default">
                {partner.description}
              </p>
              <div className="text-xs text-gray-500 space-y-1 cursor-default">
                <div>Hamkorlik: {partner.since}</div>
                <div>{partner.projects}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Partnership Benefits */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto mb-16"
      >
        <motion.div custom={0} variants={fadeUp} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 cursor-default">
            Hamkorlik Afzalliklari
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto cursor-default">
            Biz bilan hamkorlik qilish sizga qanday imkoniyatlar keltirishini
            bilib oling
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {partnershipBenefits.map((benefit, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-all duration-300 border border-gray-100 cursor-pointer"
            >
              <div className="flex justify-center mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 cursor-pointer">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm cursor-default">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white mb-12"
      >
        <motion.h2
          custom={0}
          variants={fadeUp}
          className="text-2xl md:text-3xl font-bold mb-4 cursor-default"
        >
          Hamkor Bo'lishni Istaysizmi?
        </motion.h2>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="text-indigo-100 mb-6 max-w-2xl mx-auto cursor-default"
        >
          Biz bilan hamkorlik qiling va yangi avlod dasturchilarni
          rivojlantirishga yordam bering. Hamkorlik takliflaringizni qabul
          qilamiz.
        </motion.p>
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={handlePartnershipInquiry}
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center cursor-pointer"
          >
            Hamkorlik Taklifi <FaArrowRight className="ml-2" />
          </button>
          <button
            onClick={() => navigate("/about")}
            className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Biz Haqimizda
          </button>
        </motion.div>
      </motion.section>

      {/* Success Stories */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto"
      >
        <motion.div custom={0} variants={fadeUp} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 cursor-default">
            Muvaffaqiyat Hikoyalari
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto cursor-default">
            Hamkorlarimiz bilan birga amalga oshirgan muvaffaqiyatli
            loyihalarimiz
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Google AI Academy",
              description:
                "Sun'iy intellekt bo'yicha mutaxassislar tayyorlash dasturi",
              result: "200+ bitiruvchi",
              partner: "Google",
            },
            {
              title: "Microsoft Cloud Program",
              description:
                "Bulut texnologiyalari bo'yicha malaka oshirish kursi",
              result: "150+ sertifikatlangan",
              partner: "Microsoft",
            },
            {
              title: "Amazon Web Services",
              description: "AWS sertifikatlari uchun tayyorgarlik kursi",
              result: "95% muvaffaqiyat darajasi",
              partner: "Amazon",
            },
          ].map((story, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2 cursor-pointer">
                {story.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3 cursor-default">
                {story.description}
              </p>
              <div className="flex justify-between items-center text-xs text-gray-500 cursor-default">
                <span>{story.result}</span>
                <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded">
                  {story.partner}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default Partners;
