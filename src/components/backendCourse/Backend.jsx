import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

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
    title: "Node.js",
    link: "nodejs",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    level: "Boshlang'ich",
  },
  {
    id: 2,
    title: "Express.js",
    link: "expressjs",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    level: "Murakkab",
  },
  {
    id: 3,
    title: "PostgreSQL",
    link: "postgresql",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    level: "O'rta",
  },
  {
    id: 4,
    title: "MongoDB",
    link: "mongodb",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    level: "O'rta",
  },
];

const Backend = () => {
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
      course: "Node.js",
      question: "Node.js da global object nomi nima?",
      options: ["window", "global", "document", "navigator"],
      correctAnswer: 1,
    },
    {
      id: 2,
      course: "Express.js",
      question: "Express.js da middleware nima?",
      options: [
        "Frontend va backend o'rtasidagi aloqa",
        "Request va response o'rtasidagi funksiya",
        "Ma'lumotlar bazasi modeli",
        "Server konfiguratsiyasi",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      course: "PostgreSQL",
      question: "PostgreSQL qanday turdagi ma'lumotlar bazasi?",
      options: ["NoSQL", "Relational", "Document", "Key-Value"],
      correctAnswer: 1,
    },
    {
      id: 4,
      course: "MongoDB",
      question: "MongoDB da ma'lumotlar qanday saqlanadi?",
      options: [
        "Jadvallar shaklida",
        "Hujjatlar (JSON) shaklida",
        "Kalit-qiymat juftligida",
        "Graf shaklida",
      ],
      correctAnswer: 1,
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-6 md:px-20 py-16">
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
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-6"
        >
          Backend Kurslari
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
        >
          Server dasturlash, ma'lumotlar bazasi va backend texnologiyalarini
          mukammal o'rganing.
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
                ? "bg-blue-600 text-white shadow-md"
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
            <div className="absolute top-0 right-0 w-24 h-24 -mr-6 -mt-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-full"></div>

            <div className="flex justify-center mb-4 relative z-10">
              <div
                className={`bg-gradient-to-br ${course.color} h-20 w-20 rounded-2xl flex items-center justify-center p-3 shadow-md`}
              >
                <img
                  src={course.logo}
                  alt={course.title}
                  className="w-12 h-12 object-contain"
                  style={{
                    filter:
                      course.logoBg === "white"
                        ? "brightness(0) invert(1)"
                        : "none",
                  }}
                />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors relative z-10">
              {course.title}
            </h3>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/course/${course.link}`);
              }}
              className="cursor-pointer mt-4 px-4 py-2 bg-blue-100 text-blue-600 rounded-xl text-sm font-medium hover:bg-blue-600 hover:text-white transition-colors relative z-10"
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
          className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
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
              <h2 className="text-2xl font-bold">Backend Imtihoni</h2>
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
                <div className="text-4xl font-bold text-blue-600 mb-2">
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
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                  >
                    Yopish
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-600">
                      Savol {currentQuestion + 1} / {examQuestions.length}
                    </span>
                    <span className="text-sm font-medium text-gray-500">
                      {examQuestions[currentQuestion].course}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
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
                              ? "border-blue-500 bg-blue-50 shadow-md"
                              : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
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
                                  ? "border-blue-500 bg-blue-500 text-white"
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
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

export default Backend;
