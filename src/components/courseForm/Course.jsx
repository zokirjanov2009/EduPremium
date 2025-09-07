import React, { useState, useEffect } from "react";
import {
  FaCheck,
  FaClock,
  FaUsers,
  FaStar,
  FaVideo,
  FaCertificate,
  FaMobileAlt,
  FaLaptop,
  FaGraduationCap,
  FaShoppingCart,
  FaPhone,
  FaArrowRight,
  FaRegHeart,
  FaHeart,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

const Course = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Favorites ni localStorage dan o'qish
  useEffect(() => {
    const savedFavorites = localStorage.getItem("courseFavorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
    // Simulate loading
    setTimeout(() => setLoading(false), 1000);
  }, []);

  // Favorites ni localStorage ga saqlash
  useEffect(() => {
    localStorage.setItem("courseFavorites", JSON.stringify(favorites));
  }, [favorites]);

  const courses = [
    {
      id: 1,
      title: "Frontend Dasturlash",
      description:
        "HTML, CSS, JavaScript, React va boshqa modern texnologiyalar",
      duration: "6 oy",
      students: "1200+",
      rating: 4.9,
      features: [
        "120+ video darslar",
        "20+ real loyihalar",
        "1-1 mentorlik",
        "Sertifikat",
        "Lifetime access",
      ],
      category: "frontend",
      image:
        "https://images.unsplash.com/photo-1581276879432-15e50529f34b?w=500&auto=format&fit=crop&q=80",
      instructor: "Azizbek Muhammadov",
      instructorImage:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
      language: "O'zbek",
      lessons: 120,
      projects: 20,
    },
    {
      id: 2,
      title: "Backend Dasturlash",
      description: "Node.js, Python, Java va ma'lumotlar bazalari",
      duration: "5 oy",
      students: "950+",
      level: "Boshlang'ich",
      rating: 4.8,
      features: [
        "100+ video darslar",
        "15+ real loyihalar",
        "1-1 mentorlik",
        "Sertifikat",
        "Lifetime access",
      ],
      category: "backend",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80",
      instructor: "Javohir Nurmatov",
      instructorImage:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
      language: "O'zbek",
      lessons: 100,
      projects: 15,
    },
    {
      id: 3,
      title: "Mobil Dasturlash",
      description:
        "React Native va Flutter bilan Android/iOS ilovalar yaratish",
      duration: "4 oy",
      students: "800+",
      level: "O'rta",
      rating: 4.7,
      features: [
        "80+ video darslar",
        "12+ real loyihalar",
        "1-1 mentorlik",
        "Sertifikat",
        "Lifetime access",
      ],
      category: "mobile",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80",
      instructor: "Dilnoza Yusupova",
      instructorImage:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
      language: "O'zbek",
      lessons: 80,
      projects: 12,
    },
    {
      id: 4,
      title: "Kiberxavfsizlik",
      description: "Ethical Hacking, Pentesting va ma’lumotlarni himoyalash",
      duration: "6 oy",
      students: "500+",
      rating: 4.7,
      features: [
        "100+ video darslar",
        "Haqiqiy xakerlik simulyatsiyalari",
        "Sertifikat",
        "Mentor yordami",
        "CTF musobaqalari",
      ],
      category: "cybersecurity",
      image: "/cyber-security.jpg",
    },
    {
      id: 5,
      title: "Sun’iy Intellekt",
      description: "Deep Learning, Computer Vision va NLP loyihalari",
      duration: "7 oy",
      students: "400+",
      rating: 4.9,
      features: [
        "TensorFlow va PyTorch",
        "20+ AI loyihalari",
        "Mentorlik",
        "Sertifikat",
      ],
      category: "ai",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80",
    },
    {
      id: 6,
      title: "Graphic Dizayn",
      description: "Photoshop, Illustrator va boshqa dizayn dasturlari",
      duration: "4 oy",
      students: "950+",
      level: "Boshlang'ich",
      rating: 4.7,
      features: [
        "85+ video darslar",
        "16+ real loyihalar",
        "1-1 mentorlik",
        "Sertifikat",
        "Lifetime access",
      ],
      category: "graphic",
      image: "/public/course-10.jpg",
    },
    {
      id: 7,
      title: "SMM va Marketing",
      description: "Ijtimoiy tarmoqlarda marketing va kontent yaratish",
      duration: "3 oy",
      students: "1200+",
      level: "Boshlang'ich",
      rating: 4.6,
      features: [
        "70+ video darslar",
        "12+ real loyihalar",
        "1-1 mentorlik",
        "Sertifikat",
        "Lifetime access",
      ],
      category: "smm",
      image: "/public/course-11.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-4 md:px-8 lg:px-20 py-12 md:py-16">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-8 md:pt-10 mb-8 md:mb-12"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent h-15"
        >
          Bizning Kurslarimiz
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-4 md:mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
        >
          O'zingizga mos kursni tanlang va karyerangizni keyingi bosqichga olib
          chiqing
        </motion.p>
      </motion.header>

      {/* Courses Grid */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-7xl mx-auto mb-12 md:mb-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              custom={i}
              variants={fadeUp}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group ${
                selectedCourse === course.id ? "ring-2 ring-indigo-500" : ""
              }`}
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-5 md:p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {course.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <FaClock className="mr-1" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <FaUsers className="mr-1" />
                    <span>{course.students}</span>
                  </div>
                  <div className="flex items-center text-sm text-yellow-500">
                    <FaStar className="mr-1" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  {course.features.slice(0, 3).map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <FaCheck className="text-green-500 mr-2" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  {course.features.length > 3 && (
                    <div className="text-sm text-indigo-600 font-medium">
                      +{course.features.length - 3} batafsil
                    </div>
                  )}
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      const isLoggedIn = localStorage.getItem("isLoggedIn");
                      if (isLoggedIn === "true") {
                        // Foydalanuvchi kirgan bo'lsa, kurs sahifasiga yo'naltirish
                        navigate(`/courses/${course.category}`);
                      } else {
                        // Agar foydalanuvchi kirmagan bo'lsa, alert berish va register sahifasiga yo'naltirish
                        alert(
                          "Siz ro'yxatdan o'tmagansiz. Iltimos, avval ro'yxatdan o'ting!"
                        );
                        navigate("/register");
                      }
                    }}
                    className="cursor-pointer flex-1 py-3 rounded-lg font-semibold transition-colors bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    Darsni Ko‘rish
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto mb-12 md:mb-16"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 md:mb-12 text-center">
          Nega Aynan Bizning Kurslarimiz?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <FaVideo className="text-3xl text-indigo-600" />,
              title: "Video Darslar",
              description:
                "100+ sifatli video darslar, har bir dars amaliy misollar bilan",
            },
            {
              icon: <FaCertificate className="text-3xl text-green-600" />,
              title: "Sertifikat",
              description:
                "Xalqaro miqyosda tan olinadigan sertifikatga ega bo'ling",
            },
            {
              icon: <FaMobileAlt className="text-3xl text-blue-600" />,
              title: "Mobile Access",
              description:
                "Istalgan vaqt, istalgan joyda telefon yoki planshet orqali o'rganing",
            },
            {
              icon: <FaLaptop className="text-3xl text-purple-600" />,
              title: "Real Loyihalar",
              description:
                "Haqiqiy ish beruvchilar qilgan topshiriqlar asosida o'rganing",
            },
            {
              icon: <FaGraduationCap className="text-3xl text-orange-600" />,
              title: "Mentorlik",
              description:
                "Tajribali mutaxassislardan 1-1 shaklda maslahat oling",
            },
            {
              icon: <FaUsers className="text-3xl text-teal-600" />,
              title: "Jamoa",
              description:
                "5000+ faol o'quvchilar jamoasiga qo'shiling va networking qiling",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                {item.title}
              </h3>
              <p className="text-gray-600 text-center">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white mb-12 md:mb-16"
      >
        <motion.h2
          custom={0}
          variants={fadeUp}
          className="text-2xl md:text-3xl font-bold mb-4"
        >
          Karyerangizni keyingi bosqichga olib chiqing
        </motion.h2>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="text-lg mb-8 opacity-90"
        >
          Hoziroq kursimizga yoziling va 50% gacha chegirmalardan foydalaning
        </motion.p>
        <motion.div custom={2} variants={fadeUp} className="space-x-4">
          <Link
            to="/courses"
            className="inline-block bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Barcha Kurslarni Ko'rish
          </Link>
          <Link
            to="/contact"
            className="inline-block border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors"
          >
            Konsultatsiya Olish
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default Course;
