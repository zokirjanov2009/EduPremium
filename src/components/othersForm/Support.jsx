import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  Users,
  BookOpen,
  CreditCard,
  FileText,
  Video,
  Download,
  Clock,
  Globe,
} from "lucide-react";

const Support = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const faqCategories = [
    { id: "all", name: "Barchasi", icon: <BookOpen className="h-5 w-5" /> },
    { id: "courses", name: "Kurslar", icon: <Video className="h-5 w-5" /> },
    { id: "payment", name: "To'lov", icon: <CreditCard className="h-5 w-5" /> },
    { id: "technical", name: "Texnik", icon: <Globe className="h-5 w-5" /> },
    { id: "account", name: "Hisob", icon: <Users className="h-5 w-5" /> },
  ];

  const faqs = [
    {
      question: "Kurslarga qanday yozilish mumkin?",
      answer:
        "Kurslarga yozilish uchun avval ro'yxatdan o'ting, so'ngra kerakli kursni tanlab 'Xarid qilish' tugmasini bosing. To'lovni amalga oshirgach, kursga kirish huquqiga ega bo'lasiz.",
      category: "courses",
    },
    {
      question: "Kurslarni qancha vaqt davomida ko'rish mumkin?",
      answer:
        "Kurslarni siz xohlagan vaqtda, xohlagan joyda ko'rishingiz mumkin. Kurs materiallari cheklovsiz muddatga ochiq bo'ladi.",
      category: "courses",
    },
    {
      question: "To'lovni qanday usullarda amalga oshirish mumkin?",
      answer:
        "To'lovni bank kartasi, elektron hamyon yoki bank orqali amalga oshirishingiz mumkin. Barcha to'lov usullari xavfsizlik standartlariga javob beradi.",
      category: "payment",
    },
    {
      question: "Mentorlar bilan qanday bog'lanish mumkin?",
      answer:
        "Har bir kursda mentorlar bilan bog'lanish imkoniyati mavjud. Shuningdek, har hafta onlayn suhbatlar va konsultatsiyalar o'tkaziladi.",
      category: "courses",
    },
    {
      question: "Kursni tugatgach sertifikat olish mumkinmi?",
      answer:
        "Ha, kursni muvaffaqiyatli tugatgan barcha o'quvchilar xalqaro tan olingan sertifikat bilan taqdirlanadi.",
      category: "courses",
    },
    {
      question: "Video darslarni yuklab olish mumkinmi?",
      answer:
        "Ha, aksariyat darslarni oflayn ko'rish uchun yuklab olishingiz mumkin. Bu imkoniyat har bir kurs uchun alohida ko'rsatilgan.",
      category: "technical",
    },
    {
      question: "Parolni qanday tiklash mumkin?",
      answer:
        "Parolni unutgan bo'lsangiz, login sahifasidagi 'Parolni unutdingizmi?' tugmasini bosing. Elektron pochtangizga parolni tiklash uchun havola yuboriladi.",
      category: "account",
    },
    {
      question:
        "Kursni muddatidan oldin tugatsam pul qaytarib olsam bo'ladimi?",
      answer:
        "Ha, 30 kun ichida kursni boshlagan bo'lsangiz va 30% dan kam darslarni ko'rgan bo'lsangiz, to'liq pul qaytarib olishingiz mumkin.",
      category: "payment",
    },
  ];

  const supportOptions = [
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Onlayn chat",
      description: "24/7 onlayn yordam xizmati",
      action: "Chatni boshlash",
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Telefon orqali",
      description: "+998 71 123 45 67",
      action: "Qo'ng'iroq qilish",
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: "Elektron pochta",
      description: "yordam@edupremium.uz",
      action: "Xabar yuborish",
    },
  ];

  const resources = [
    {
      title: "Foydalanuvchi qo'llanmasi",
      description: "Platformadan to'liq foydalanish bo'yicha qo'llanma",
      icon: <FileText className="h-6 w-6" />,
      link: "#",
    },
    {
      title: "Video qo'llanma",
      description: "Platforma ishlatish bo'yicha video darslar",
      icon: <Video className="h-6 w-6" />,
      link: "#",
    },
    {
      title: "Tez-tez so'raladigan savollar",
      description: "Barcha FAQ lar yig'ilgan sahifa",
      icon: <BookOpen className="h-6 w-6" />,
      link: "#",
    },
    {
      title: "Yuklab olish markazi",
      description: "Foydali dastur va materiallar",
      icon: <Download className="h-6 w-6" />,
      link: "#",
    },
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      (faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (activeCategory === "all" || faq.category === activeCategory)
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Qo'llab-quvvatlash markazi
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Biz sizga har qanday savolingiz bo'yicha yordam berishga tayyormiz.
            Quyidagi resurslar yoki bevosita aloqa orqali yordam oling.
          </p>
        </motion.div>

        {/* Qidiruv */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Savolingizni yozing..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </motion.div>

        {/* FAQ Kategoriyalari */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {faqCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-4 py-2 rounded-full ${
                activeCategory === category.id
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Ko'p So'raladigan Savollar
          </h2>
          <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? null : index)
                    }
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-medium text-gray-900">
                      {faq.question}
                    </span>
                    {activeFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-indigo-600" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="px-6 pb-6"
                    >
                      <p className="text-gray-600">{faq.answer}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))
            ) : (
              <div className="text-center py-8 bg-white rounded-lg shadow">
                <p className="text-gray-600">
                  Hech narsa topilmadi. Boshqa so'zlar bilan qayta urunib
                  ko'ring yoki quyidagi kanallar orqali yordam so'rang.
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Foydali resurslar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Foydali Resurslar
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <motion.a
                key={index}
                href={resource.link}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow block"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg text-indigo-600 mb-4">
                  {resource.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {resource.title}
                </h3>
                <p className="text-gray-600 text-sm">{resource.description}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Yordam kanallari */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Bevosita Yordam
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {supportOptions.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full text-indigo-600 mb-4">
                  {option.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {option.title}
                </h3>
                <p className="text-gray-600 mb-4">{option.description}</p>
                <button className="text-indigo-600 font-medium hover:text-indigo-800">
                  {option.action}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Support;
