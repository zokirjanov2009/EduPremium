import React, { useState, useEffect } from "react";
import {
  FaUsers,
  FaChartLine,
  FaAward,
  FaLightbulb,
  FaGlobe,
  FaGraduationCap,
  FaBookOpen,
  FaLaptopCode,
  FaUserTie,
  FaStar,
  FaRocket,
  FaPlay,
  FaCalendarAlt,
  FaCertificate,
  FaChevronLeft,
  FaChevronRight,
  FaQuoteLeft,
  FaChalkboardTeacher,
  FaHandsHelping,
  FaChevronDown,
  FaLaptop,
  FaSearch,
  FaComments,
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaHeart,
  FaRegClock,
  FaMobileAlt,
  FaShieldAlt,
  FaBrain,
  FaCode,
  FaPalette,
  FaLanguage,
  FaChartBar,
  FaBullseye,
  FaCloudDownloadAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Animatsiya variants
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

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [email, setEmail] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navigate = useNavigate();

  const testimonials = [
    {
      text: "Platforma men uchun yangi imkoniyatlar ochdi. Kurslar juda samarali va interfaol! Darslar tushunarli va amaliyotga yo'naltirilgan.",
      name: "Dilshod Rahmonov",
      role: "Frontend Developer",
      img: "https://randomuser.me/api/portraits/men/41.jpg",
      rating: 5,
    },
    {
      text: "Darslar tushunarli va qiziqarli. O'qituvchilar har bir savolga javob berishadi. Loyihalar orqali real tajriba olish mumkin.",
      name: "Zarina Ismoilova",
      role: "UX Designer",
      img: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
    },
    {
      text: "Sertifikatim ishga joylashishda katta yordam berdi. Rahmat katta platformaga! Mentorlar doimo yordam berishga tayyor.",
      name: "Jahongir Ortiqov",
      role: "Backend Developer",
      img: "https://randomuser.me/api/portraits/men/62.jpg",
      rating: 5,
    },
    {
      text: "Birinchi oydan o'zimni ishlab topdim. Kurs narxlari ham boshqa platformalarga qaraganda ancha arzon.",
      name: "Sanjar Jo'rayev",
      role: "Full Stack Developer",
      img: "https://randomuser.me/api/portraits/men/72.jpg",
      rating: 5,
    },
    {
      text: "Xorijiy tillarni o'rganish uchun ajoyib platforma. O'qituvchilar malakali va darslar qiziqarli.",
      name: "Dilobar Xasanova",
      role: "English Teacher",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
      rating: 5,
    },
  ];

  const supportOptions = [
    {
      icon: <FaComments className="h-6 w-6" />,
      title: "Onlayn chat",
      description: "24/7 onlayn yordam xizmati",
      action: "Chatni boshlash",
    },
    {
      icon: <FaPhoneAlt className="h-6 w-6" />,
      title: "Telefon orqali",
      description: "+998 71 123 45 67",
      action: "Qo'ng'iroq qilish",
    },
    {
      icon: <FaEnvelope className="h-6 w-6" />,
      title: "Elektron pochta",
      description: "yordam@edupremium.uz",
      action: "Xabar yuborish",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.offsetHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setScrollProgress(scrollPercent);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial(
      currentTestimonial === testimonials.length - 1
        ? 0
        : currentTestimonial + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      currentTestimonial === 0
        ? testimonials.length - 1
        : currentTestimonial - 1
    );
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(
      `Obuna bo'lganingiz uchun rahmat! ${email} manziliga xabar yuborildi.`
    );
    setEmail("");
  };

  // Kursni ko'rish funksiyasi
  const handleViewCourse = (courseCategory) => {
    navigate(`/courses/${courseCategory}`);
  };

  // Yo'nalishni ko'rish funksiyasi
  const handleViewPath = (pathCategory) => {
    navigate(`/courses/${pathCategory}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600"
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="pt-16 px-4 md:px-8 lg:px-20 py-12 space-y-20">
        {/* Hero Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-between pt-10 pb-8 gap-8 md:gap-12"
        >
          <motion.div custom={0} variants={fadeUp} className="md:w-1/2">
            <div className="inline-flex items-center justify-center bg-indigo-100 text-indigo-600 px-4 py-1.5 rounded-full text-sm mb-4 cursor-default">
              <FaRocket className="mr-2" />
              <span>Zamonaviy Ta'lim Platformasi</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6 h-35 cursor-default">
              Kelajak Kasblarini O'rganishni Boshlang
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed cursor-default">
              Bizning platformamiz orqali zamonaviy kasblarni o'rganing, o'z
              karyerangizni keyingi bosqichga olib chiqing va dunyo miqyosidagi
              mutaxassislar bilan hamkorlik qiling.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-indigo-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-indigo-700 transition-colors flex items-center justify-center cursor-pointer"
                onClick={() => navigate("/register")}
              >
                <FaPlay className="mr-2 text-sm" /> Hoziroq Boshlash
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-full font-semibold hover:bg-indigo-50 transition-colors cursor-pointer"
                onClick={() => navigate("/courses")}
              >
                Kurslarimizni Ko'rish
              </motion.button>
            </div>
            <div className="mt-8 flex items-center gap-4 cursor-default">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://randomuser.me/api/portraits/${
                      i % 2 === 0 ? "wo" : ""
                    }men/${i * 7}.jpg`}
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                ))}
              </div>
              <div className="text-sm text-gray-600">
                <p className="font-semibold">5,000+ o'quvchi</p>
                <p>Platformamizda o'qimoqda</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            custom={1}
            variants={scaleIn}
            className="md:w-1/2 relative"
          >
            <div className="bg-white rounded-2xl shadow-lg p-2 border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
                alt="Online Learning"
                className="rounded-xl w-full h-auto"
              />
            </div>
            {/* Floating elements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -top-4 -left-4 bg-white p-3 rounded-xl shadow-md flex items-center gap-2 cursor-default"
            >
              <div className="bg-green-100 p-2 rounded-full">
                <FaGraduationCap className="text-green-600 text-lg" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">300+</p>
                <p className="text-xs text-gray-500">Bitiruvchilar</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute -bottom-4 -right-2 bg-white p-3 rounded-xl shadow-md flex items-center gap-2 cursor-default"
            >
              <div className="bg-blue-100 p-2 rounded-full">
                <FaChalkboardTeacher className="text-blue-600 text-lg" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">50+</p>
                <p className="text-xs text-gray-500">Mutaxassislar</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="absolute top-5 -right-2 bg-white p-3 rounded-xl shadow-md flex items-center gap-2 cursor-default"
            >
              <div className="bg-purple-100 p-2 rounded-full">
                <FaAward className="text-purple-600 text-lg" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">98%</p>
                <p className="text-xs text-gray-500">Muvaffaqiyat</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center max-w-6xl mx-auto"
        >
          {[
            {
              value: "10K+",
              label: "Faol O'quvchilar",
              icon: <FaUsers className="text-indigo-500 text-xl" />,
            },
            {
              value: "50+",
              label: "Ekspert O'qituvchilar",
              icon: <FaUserTie className="text-blue-500 text-xl" />,
            },
            {
              value: "30+",
              label: "Yo'nalishlar",
              icon: <FaBookOpen className="text-green-500 text-xl" />,
            },
            {
              value: "98%",
              label: "Muvaffaqiyat Darajasi",
              icon: <FaStar className="text-yellow-500 text-xl" />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={scaleIn}
              className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition-all duration-300 border border-gray-100 cursor-pointer"
            >
              <div className="flex justify-center text-xl mb-3">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 cursor-default">{item.value}</h3>
              <p className="text-gray-600 mt-1 text-xs md:text-sm cursor-default">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.section>

        {/* Learning Paths */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            custom={0}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 cursor-default">
              O'qish Yo'nalishlari
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto cursor-default">
              Qaysi yo'nalish sizga mos kelishini bilib oling va o'rganishni
              boshlang
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Dasturlash",
                description: "Web, Mobile va Desktop dasturlash tillari",
                courses: "12 kurs",
                duration: "6-18 oy",
                icon: <FaLaptopCode className="text-blue-600 text-2xl" />,
                color: "bg-blue-100",
                technologies: ["JavaScript", "Python", "Java", "C++"],
                category: "frontend"
              },
              {
                title: "Dizayn",
                description: "Grafik, UI/UX va 3D dizyn yo'nalishlari",
                courses: "8 kurs",
                duration: "4-12 oy",
                icon: <FaPalette className="text-purple-600 text-2xl" />,
                color: "bg-purple-100",
                technologies: ["Figma", "Adobe XD", "Photoshop", "Illustrator"],
                category: "graphic"
              },
              {
                title: "Sun'iy Intellekt",
                description: "Machine Learning, Deep Learning va AI",
                courses: "6 kurs",
                duration: "3-9 oy",
                icon: <FaBrain className="text-green-600 text-2xl" />,
                color: "bg-green-100",
                technologies: ["Python", "TensorFlow", "PyTorch", "Keras"],
                category: "ai"
              },
            ].map((path, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                className="bg-white p-6 rounded-xl shadow-md hover:-translate-y-1 transition-transform duration-300 border border-gray-100 group cursor-pointer"
                onClick={() => handleViewPath(path.category)}
              >
                <div
                  className={`${path.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  {path.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 cursor-pointer">
                  {path.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm cursor-default">{path.description}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {path.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between text-xs text-gray-500 mb-4 cursor-default">
                  <span>{path.courses}</span>
                  <span>{path.duration}</span>
                </div>
                <button 
                  className="w-full bg-indigo-50 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-colors text-sm cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewPath(path.category);
                  }}
                >
                  Ko'rish
                </button>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Popular Courses */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            custom={0}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 cursor-default">
              Mashhur Kurslar
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto cursor-default">
              Eng yaxshi mutaxassislar tomonidan tayyorlangan kurslarimiz bilan
              tanishing
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Web Dasturlash",
                description:
                  "Modern web texnologiyalari: HTML, CSS, JavaScript va React",
                duration: "6 oy",
                level: "Boshlang'ich",
                students: "2500+",
                category: "frontend",
                image:
                  "https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                instructor: "Azizbek Nosirov",
                instructorImage:
                  "https://randomuser.me/api/portraits/men/32.jpg",
                rating: 4.9,
                lessons: 48,
              },
              {
                title: "Mobil Dasturlash",
                description:
                  "React Native va Flutter bilan mobil ilovalarni yarating",
                duration: "8 oy",
                level: "O'rta",
                students: "1800+",
                category: "mobile",
                image:
                  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80",
                instructor: "Dilnoza Xasanova",
                instructorImage:
                  "https://randomuser.me/api/portraits/women/44.jpg",
                rating: 4.8,
                lessons: 56,
              },
              {
                title: "Kiberxavfsizlik",
                description: "Kiberxavfsizlikni eng yuqori darajada o'rganing",
                duration: "4 oy",
                level: "Har qanday",
                students: "3200+",
                category: "cybersecurity",
                image:
                  "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&q=80",
                instructor: "Javohir Siddiqov",
                instructorImage:
                  "https://randomuser.me/api/portraits/men/67.jpg",
                rating: 4.7,
                lessons: 32,
              },
            ].map((course, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group border border-gray-100 cursor-pointer"
                onClick={() => handleViewCourse(course.category)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-indigo-600 text-white px-2 py-1 rounded-full text-xs font-medium cursor-default">
                    {course.category}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-gray-700 cursor-default">
                    {course.duration}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded cursor-default">
                      {course.level}
                    </span>
                    <div className="flex items-center cursor-default">
                      <FaStar className="text-yellow-400 text-sm" />
                      <span className="text-sm font-medium ml-1">
                        {course.rating}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-1 cursor-pointer">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 cursor-default">
                    {course.description}
                  </p>
                  <div className="flex items-center mb-4 cursor-default">
                    <img
                      src={course.instructorImage}
                      alt={course.instructor}
                      className="w-8 h-8 rounded-full mr-2"
                    />
                    <span className="text-sm text-gray-700">
                      {course.instructor}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-4 cursor-default">
                    <div className="flex items-center text-sm text-gray-500">
                      <FaUsers className="mr-1 text-xs" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <FaPlay className="mr-1 text-xs" />
                      <span>{course.lessons} dars</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <button 
                      className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewCourse(course.category);
                      }}
                    >
                      Batafsil
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Testimonials Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            custom={0}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 cursor-default">
              O'quvchilarimiz Fikrlari
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto cursor-default">
              Platformamizda o'qigan bitiruvchilarimizning tajribalari va
              fikrlari
            </p>
          </motion.div>

          <div className="relative bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <FaQuoteLeft className="text-4xl text-indigo-100" />
              <div className="flex items-center space-x-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      i === currentTestimonial
                        ? "bg-indigo-600 w-6"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </div>

            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-8"
            >
              <p className="text-lg text-gray-700 leading-relaxed mb-6 max-w-3xl mx-auto cursor-default">
                "{testimonials[currentTestimonial].text}"
              </p>
              <div className="flex items-center justify-center space-x-2 mb-4 cursor-default">
                {[...Array(testimonials[currentTestimonial].rating)].map(
                  (_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  )
                )}
              </div>
              <div className="flex items-center justify-center cursor-default">
                <img
                  src={testimonials[currentTestimonial].img}
                  alt={testimonials[currentTestimonial].name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <FaChevronLeft className="text-gray-600" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <FaChevronRight className="text-gray-600" />
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Home;