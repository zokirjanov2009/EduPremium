import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

const course = [
  {
    id: 1,
    title: "HTML",
    link: "html",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    level: "Boshlang'ich",
  },
  {
    id: 2,
    title: "CSS",
    link: "css",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    level: "Boshlang'ich",
  },
  {
    id: 3,
    title: "Tailwind",
    link: "tailwind",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    level: "O'rta",
  },
  {
    id: 4,
    title: "JavaScript",
    link: "javascript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    level: "O'rta",
  },
  {
    id: 5,
    title: "TypeScript",
    link: "typescript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    level: "Murakkab",
  },
  {
    id: 6,
    title: "React JS",
    link: "reactjs",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    level: "O'rta",
  },
  {
    id: 7,
    title: "Vue JS",
    link: "vuejs",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    level: "O'rta",
  },
  {
    id: 8,
    title: "Bootstrap",
    link: "bootstrap",
    logo: "/Bootstrap.jpg",
    level: "Murakkab",
  },
];

const Frontend = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [filter, setFilter] = useState("all");
  const [showExam, setShowExam] = useState(false);

  const filteredCourses =
    filter === "all"
      ? course
      : course.filter((course) => course.level.toLowerCase().includes(filter));

  const navigate = useNavigate();

  // Imtihon savollari - har bir kurs uchun 1 ta savol
  const examQuestions = [
    {
      id: 1,
      course: "HTML",
      question: "HTML5 da yangi qo'shilgan semantic elementlar qaysilar?",
      options: [
        "<div> va <span>",
        "<header>, <footer>, <section>, <article>",
        "<table> va <form>",
        "<p> va <a>",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      course: "CSS",
      question: "CSS da 'box-sizing: border-box' nima qiladi?",
      options: [
        "Elementning border va padding ni width ichiga oladi",
        "Elementning faqat content width ni o'zgartiradi",
        "Elementga shadow qo'shadi",
        "Elementning height ni avtomatik o'lchaydi",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      course: "Tailwind",
      question: "Tailwind CSS ning asosiy afzalligi nima?",
      options: [
        "Utility-first yondashuv, tez ishlash imkoniyati",
        "JavaScript bilan ishlay olmasligi",
        "Faqat kichik loyihalar uchun",
        "Bootstrap dan ko'ra sekinroq",
      ],
      correctAnswer: 0,
    },
    {
      id: 4,
      course: "JavaScript",
      question: "JavaScript da 'let', 'const', va 'var' ning farqi nima?",
      options: [
        "let va const block scope, var function scope",
        "Hammasi bir xil",
        "var let dan yangiroq",
        "const o'zgaruvchan, let doimiy",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      course: "TypeScript",
      question: "TypeScript ning JavaScript dan asosiy farqi nima?",
      options: [
        "Static type checking",
        "Tezroq ishlaydi",
        "Brauzer tomonidan to'g'ridan-to'g'ri ishlaydi",
        "Syntax jihatdan butunlay boshqacha",
      ],
      correctAnswer: 0,
    },
    {
      id: 6,
      course: "React JS",
      question: "React da state ni qanday o'zgartiramiz?",
      options: [
        "To'g'ridan-to'g'ri this.state = yangiQiymat",
        "setState() yoki useState hook bilan",
        "props orqali",
        "render() methodida",
      ],
      correctAnswer: 1,
    },
    {
      id: 7,
      course: "Vue JS",
      question: "Vue.js da two-way data binding qanday amalga oshiriladi?",
      options: [
        "v-model directive orqali",
        "v-bind bilan",
        "v-if orqali",
        "methods ichida",
      ],
      correctAnswer: 0,
    },
    {
      id: 8,
      course: "Bootstrap",
      question: "Bootstrap da responsive design qanday amalga oshiriladi?",
      options: [
        "Grid system va breakpoint lar orqali",
        "Faql JavaScript bilan",
        "Maxsus CSS fayllar yozish orqali",
        "Bootstrap responsive emas",
      ],
      correctAnswer: 0,
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [examResult, setExamResult] = useState(null);

  const handleAnswerSelect = (questionId, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: answerIndex,
    });
  };

  const handleExamSubmit = () => {
    let correctCount = 0;
    examQuestions.forEach((question) => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correctCount++;
      }
    });

    const score = (correctCount / examQuestions.length) * 100;
    setExamResult({ score, correctCount, total: examQuestions.length });
  };

  const handleRetryExam = () => {
    setExamResult(null);
    setCurrentQuestion(0);
    setSelectedAnswers({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-6 md:px-20 py-16">
      {/* Header */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center mb-16"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6"
        >
          Frontend Kurslari
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
        >
          Eng mashhur frontend texnologiyalarni o'rganing va professional
          dasturchi bo'ling.
        </motion.p>

        {/* Filter buttons */}
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap justify-center mt-8 gap-2"
        >
          <button
            onClick={() => setFilter("all")}
            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "all"
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Hammasi
          </button>
          <button
            onClick={() => setFilter("boshlang'ich")}
            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "boshlang'ich"
                ? "bg-green-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Boshlang'ich
          </button>
          <button
            onClick={() => setFilter("o'rta")}
            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "o'rta"
                ? "bg-yellow-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            O'rta
          </button>
          <button
            onClick={() => setFilter("murakkab")}
            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === "murakkab"
                ? "bg-red-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Murakkab
          </button>
        </motion.div>
      </motion.header>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {filteredCourses.map((course, i) => (
          <motion.div
            key={course.id}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
            className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 group cursor-pointer relative overflow-hidden"
            onClick={() => setSelectedCourse(course)}
          >
            <div className="absolute top-0 right-0 w-24 h-24 -mr-6 -mt-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full"></div>

            <div className="flex justify-center mb-4 relative z-10">
              <div className="bg-gray-100 h-20 w-20 rounded-2xl flex items-center justify-center p-3 shadow-md">
                <img
                  src={course.logo}
                  alt={course.title}
                  className="w-12 h-12 object-contain"
                />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors relative z-10">
              {course.title}
            </h3>
            <button
              onClick={() => navigate(`/course/${course.link}`)}
              className="cursor-pointer mt-4 px-4 py-2 bg-indigo-100 text-indigo-600 rounded-xl text-sm font-medium hover:bg-indigo-600 hover:text-white transition-colors relative z-10"
            >
              Ko'rish
            </button>
          </motion.div>
        ))}
      </div>

      {/* Imtihon Tugmasi - Kurslardan keyin ko'rinadi */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex justify-center mt-16"
      >
        <button
          onClick={() => setShowExam(true)}
          className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        >
          Imtihon Topshirish
        </button>
      </motion.div>

      {/* Imtihon Modali */}
      {showExam && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Frontend Imtihoni</h2>
              <button
                onClick={() => setShowExam(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {examResult ? (
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">
                  Imtihon Natijalari
                </h3>
                <div className="text-4xl font-bold text-indigo-600 mb-2">
                  {examResult.score.toFixed(1)}%
                </div>
                <p className="text-gray-600 mb-6">
                  {examResult.correctCount} / {examResult.total} to'g'ri javob
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={handleRetryExam}
                    className="bg-gray-600 text-white px-6 py-2 rounded-lg"
                  >
                    Qayta Urinish
                  </button>
                  <button
                    onClick={() => setShowExam(false)}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
                  >
                    Yopish
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-indigo-600">
                      Savol {currentQuestion + 1} / {examQuestions.length}
                    </span>
                    <span className="text-sm font-medium text-gray-500">
                      {examQuestions[currentQuestion].course}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${
                          ((currentQuestion + 1) / examQuestions.length) * 100
                        }%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-medium mb-4">
                    {examQuestions[currentQuestion].question}
                  </h3>
                  <div className="space-y-3">
                    {examQuestions[currentQuestion].options.map(
                      (option, index) => (
                        <div
                          key={index}
                          className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                            selectedAnswers[
                              examQuestions[currentQuestion].id
                            ] === index
                              ? "border-indigo-500 bg-indigo-50 shadow-md"
                              : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50"
                          }`}
                          onClick={() =>
                            handleAnswerSelect(
                              examQuestions[currentQuestion].id,
                              index
                            )
                          }
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-6 h-6 rounded-full border flex items-center justify-center mr-3 ${
                                selectedAnswers[
                                  examQuestions[currentQuestion].id
                                ] === index
                                  ? "border-indigo-500 bg-indigo-500 text-white"
                                  : "border-gray-300"
                              }`}
                            >
                              {selectedAnswers[
                                examQuestions[currentQuestion].id
                              ] === index && "✓"}
                            </div>
                            <span>{option}</span>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() =>
                      setCurrentQuestion((prev) => Math.max(0, prev - 1))
                    }
                    disabled={currentQuestion === 0}
                    className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition-colors"
                  >
                    ← Oldingi
                  </button>

                  {currentQuestion === examQuestions.length - 1 ? (
                    <button
                      onClick={handleExamSubmit}
                      disabled={
                        selectedAnswers[examQuestions[currentQuestion].id] ===
                        undefined
                      }
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      ✅ Imtihonni Yakunlash
                    </button>
                  ) : (
                    <button
                      onClick={() => setCurrentQuestion((prev) => prev + 1)}
                      disabled={
                        selectedAnswers[examQuestions[currentQuestion].id] ===
                        undefined
                      }
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Keyingi →
                    </button>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Frontend;
