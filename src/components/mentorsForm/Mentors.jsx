import React, { useState } from "react";
import {
  FaArrowLeft,
  FaStar,
  FaGraduationCap,
  FaBriefcase,
  FaLinkedin,
  FaTwitter,
  FaGlobe,
  FaUserTie,
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
  FaDatabase,
  FaPalette,
  FaChartLine,
  FaPaperPlane,
  FaCheckCircle,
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

const Mentors = () => {
  const [showApplication, setShowApplication] = useState(false);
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

  const mentors = [
    {
      id: 1,
      name: "Azizbek Nurmatov",
      role: "Senior Frontend Developer",
      company: "Google",
      experience: "8+ years",
      rating: 4.9,
      students: 1250,
      courses: 5,
      specialties: ["React", "JavaScript", "TypeScript", "Next.js"],
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      bio: "Frontend dasturlash bo'yicha 8 yildan ortiq tajribaga ega. 50 dan ortiq loyihalarda ishtirok etgan.",
      category: "frontend",
      social: {
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        website: "https://personalwebsite.com",
      },
    },
    {
      id: 2,
      name: "Dilnoza Xasanova",
      role: "Backend Engineering Lead",
      company: "Amazon",
      experience: "10+ years",
      rating: 4.8,
      students: 980,
      courses: 4,
      specialties: ["Node.js", "Python", "PostgreSQL", "AWS"],
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      bio: "Backend architect va tech lead. Microservices va cloud computing bo'yicha mutaxassis.",
      category: "backend",
      social: {
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
      },
    },
    {
      id: 3,
      name: "Javohir Siddiqov",
      role: "Mobile Development Expert",
      company: "Facebook",
      experience: "7+ years",
      rating: 4.7,
      students: 850,
      courses: 3,
      specialties: ["React Native", "Flutter", "iOS", "Android"],
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      bio: "Mobile development bo'yicha 7 yillik tajriba. 30+ mobil ilova yaratgan.",
      category: "mobile",
      social: {
        linkedin: "https://linkedin.com",
        website: "https://personalwebsite.com",
      },
    },
    {
      id: 4,
      name: "Nigora Yusupova",
      role: "Data Science Specialist",
      company: "Microsoft",
      experience: "6+ years",
      rating: 4.9,
      students: 720,
      courses: 4,
      specialties: [
        "Machine Learning",
        "Python",
        "TensorFlow",
        "Data Analysis",
      ],
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      bio: "Data Science va AI bo'yicha mutaxassis. Ilmiy tadqiqotlar va sanoat loyihalarida ishtirok etgan.",
      category: "data",
      social: {
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
      },
    },
    {
      id: 5,
      name: "Sanjar Ismoilov",
      role: "UX/UI Design Lead",
      company: "Apple",
      experience: "9+ years",
      rating: 4.8,
      students: 1100,
      courses: 6,
      specialties: ["Figma", "Adobe XD", "User Research", "Prototyping"],
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      bio: "Design thinking va user experience bo'yicha 9 yillik tajriba. 100+ dizayn loyihasi.",
      category: "design",
      social: {
        linkedin: "https://linkedin.com",
        website: "https://personalwebsite.com",
      },
    },
    {
      id: 6,
      name: "Farida Qodirova",
      role: "Digital Marketing Director",
      company: "Netflix",
      experience: "8+ years",
      rating: 4.7,
      students: 950,
      courses: 5,
      specialties: ["SEO", "SMM", "Content Marketing", "Analytics"],
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      bio: "Digital marketing strategist. Turli xalqaro brendlar uchun marketing strategiyalari yaratgan.",
      category: "marketing",
      social: {
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
      },
    },
    {
      id: 7,
      name: "Bekzod Rajabov",
      role: "Full Stack Developer",
      company: "Tesla",
      experience: "7+ years",
      rating: 4.8,
      students: 1300,
      courses: 7,
      specialties: ["React", "Node.js", "MongoDB", "DevOps"],
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      bio: "Full stack development bo'yicha 7 yillik tajriba. Startup va enterprise loyihalar.",
      category: "frontend",
      social: {
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        website: "https://personalwebsite.com",
      },
    },
    {
      id: 8,
      name: "Gulnora Abdullayeva",
      role: "Product Manager",
      company: "Spotify",
      experience: "8+ years",
      rating: 4.9,
      students: 680,
      courses: 3,
      specialties: ["Product Strategy", "Agile", "User Stories", "Roadmapping"],
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      bio: "Product management bo'yicha 8 yillik tajriba. 10+ muvaffaqiyatli mahsulotlar yaratish.",
      category: "marketing",
      social: {
        linkedin: "https://linkedin.com",
        website: "https://personalwebsite.com",
      },
    },
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case "frontend":
        return <FaCode className="text-blue-500" />;
      case "backend":
        return <FaLaptopCode className="text-green-500" />;
      case "mobile":
        return <FaMobileAlt className="text-purple-500" />;
      case "data":
        return <FaDatabase className="text-red-500" />;
      case "design":
        return <FaPalette className="text-pink-500" />;
      case "marketing":
        return <FaChartLine className="text-orange-500" />;
      default:
        return <FaUserTie className="text-gray-500" />;
    }
  };

  const getCategoryName = (category) => {
    switch (category) {
      case "frontend":
        return "Frontend";
      case "backend":
        return "Backend";
      case "mobile":
        return "Mobil";
      case "data":
        return "Data Science";
      case "design":
        return "Dizayn";
      case "marketing":
        return "Marketing";
      default:
        return "Boshqa";
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Bu yerda formani yuborish logikasi bo'ladi
    console.log("Ariza yuborildi:", formData);
    setIsSubmitted(true);

    // 3 soniyadan so'ng formani yopish
    setTimeout(() => {
      setShowApplication(false);
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        specialty: "",
        experience: "",
        linkedin: "",
        portfolio: "",
        message: "",
      });
    }, 3000);
  };

  const ApplicationForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Mentorlikka Ariza
            </h2>
            <button
              onClick={() => setShowApplication(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              &times;
            </button>
          </div>

          {isSubmitted ? (
            <div className="text-center py-8">
              <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Arizangiz Qabul Qilindi!
              </h3>
              <p className="text-gray-600">Tez orada siz bilan bog'lanamiz.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ism Familiya
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Ismingiz va familiyangiz"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email manzil
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="siz@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mutaxassislik sohasi
                </label>
                <select
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="">Tanlang</option>
                  <option value="frontend">Frontend Dasturlash</option>
                  <option value="backend">Backend Dasturlash</option>
                  <option value="mobile">Mobil Dasturlash</option>
                  <option value="data">Ma'lumotlar Tahlili</option>
                  <option value="design">Dizayn</option>
                  <option value="marketing">Marketing</option>
                  <option value="other">Boshqa</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tajriba muddati
                </label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="">Tanlang</option>
                  <option value="0-1">0-1 yil</option>
                  <option value="1-3">1-3 yil</option>
                  <option value="3-5">3-5 yil</option>
                  <option value="5+">5+ yil</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  LinkedIn Profilingiz
                </label>
                <input
                  type="url"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="https://linkedin.com/in/siz"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Portfolio yoki GitHub
                </label>
                <input
                  type="url"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="https://github.com/siz"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Qo'shimcha ma'lumot
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Nima uchun mentor bo'lishni xohlaysiz?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center"
              >
                <FaPaperPlane className="mr-2" />
                Ariza Yuborish
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-6 md:px-20 py-16">
      {showApplication && <ApplicationForm />}

      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-10 mb-12"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent h-15"
        >
          Bizning Mentorlarimiz
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
        >
          Sanoat mutaxassislari va tajribali o'qituvchilar bilan o'rganing
        </motion.p>
      </motion.header>

      {/* Mentors Grid */}
      <motion.section
        id="mentors-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-7xl mx-auto mb-16"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mentors.map((mentor, i) => (
            <motion.div
              key={mentor.id}
              custom={i}
              variants={fadeUp}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-full h-60 object-cover"
                />
                {/* Kategoriya yorlig'i - chap tomonga joylashtirildi */}
                <div className="absolute top-4 left-4 bg-white text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center shadow-md">
                  {getCategoryIcon(mentor.category)}
                  <span className="ml-1 text-xs">
                    {getCategoryName(mentor.category)}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {mentor.name}
                </h3>
                <p className="text-indigo-600 font-medium mb-2">
                  {mentor.role}
                </p>
                <p className="text-gray-600 mb-4 flex items-center">
                  <FaBriefcase className="mr-2 text-gray-400" />
                  {mentor.company}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-yellow-500">
                    <FaStar className="mr-1" />
                    <span className="text-gray-700 font-semibold">
                      {mentor.rating}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    <FaGraduationCap className="inline mr-1" />
                    {mentor.students} o'quvchi
                  </div>
                  <div className="text-sm text-gray-500">
                    {mentor.courses} kurs
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Ixtisosliklar:</p>
                  <div className="flex flex-wrap gap-2">
                    {mentor.specialties.slice(0, 3).map((spec, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                      >
                        {spec}
                      </span>
                    ))}
                    {mentor.specialties.length > 3 && (
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        +{mentor.specialties.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {mentor.bio}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-3">
                    {mentor.social.linkedin && (
                      <a
                        href={mentor.social.linkedin}
                        className="text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <FaLinkedin size={18} />
                      </a>
                    )}
                    {mentor.social.twitter && (
                      <a
                        href={mentor.social.twitter}
                        className="text-gray-400 hover:text-blue-400 transition-colors"
                      >
                        <FaTwitter size={18} />
                      </a>
                    )}
                    {mentor.social.website && (
                      <a
                        href={mentor.social.website}
                        className="text-gray-400 hover:text-indigo-600 transition-colors"
                      >
                        <FaGlobe size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8 mb-16"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Mentorlarimiz Haqida Statistikalar
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">
              {mentors.length}+
            </div>
            <div className="text-gray-600">Tajribali Mentor</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">
              {mentors.reduce((acc, mentor) => acc + mentor.students, 0)}+
            </div>
            <div className="text-gray-600">O'qigan O'quvchilar</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">
              {mentors.reduce((acc, mentor) => acc + mentor.courses, 0)}+
            </div>
            <div className="text-gray-600">Yaratilgan Kurslar</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">4.8/5</div>
            <div className="text-gray-600">O'rtacha Reyting</div>
          </div>
        </div>
      </motion.section>

      {/* Become a Mentor CTA */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 text-center"
      >
        <h2 className="text-2xl font-bold mb-4">
          Mentor Bo'lishni Istaysizmi?
        </h2>
        <p className="mb-6 opacity-90">
          Tajangagingizni boshqalar bilan ulashing va yangi avlod dasturchilarga
          yordam bering
        </p>
        <Link
          to="/mentor-applacation"
          className="inline-block bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Mentorlikka Ariza Berish
        </Link>
      </motion.section>
    </div>
  );
};

export default Mentors;
