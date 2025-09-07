import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const Help = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [activeFaq, setActiveFaq] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // FAQ ma'lumotlari
  const faqs = [
    {
      question: "Kurslarga qanday yozilish mumkin?",
      answer:
        "Kurslarga yozilish uchun avval ro'yxatdan o'ting, so'ngra kerakli kursni tanlab 'Xarid qilish' tugmasini bosing. To'lovni amalga oshirgach, kursga kirish huquqiga ega bo'lasiz.",
      category: "registration",
    },
    {
      question: "Kurslarni qancha vaqt davomida ko'rish mumkin?",
      answer:
        "Kurslarni siz xohlagan vaqtda, xohlagan joyda ko'rishingiz mumkin. Kurs materiallari cheklovsiz muddatga ochiq bo'ladi. Premium kurslar uchun 1 yil davomida kirish imkoniyati beriladi.",
      category: "access",
    },
    {
      question: "To'lovni qanday usullarda amalga oshirish mumkin?",
      answer:
        "To'lovni bank kartasi (Visa, Mastercard), elektron hamyon (Payme, Click, Uzumbank) yoki bank orqali amalga oshirishingiz mumkin. Barcha to'lov usullari xavfsizlik standartlariga javob beradi.",
      category: "payment",
    },
    {
      question: "Mentorlar bilan qanday bog'lanish mumkin?",
      answer:
        "Har bir kursda mentorlar bilan bog'lanish imkoniyati mavjud. Shuningdek, har hafta onlayn suhbatlar va konsultatsiyalar o'tkaziladi. Shaxsiy kabinetingizdagi 'Mentor bilan bog'lanish' bo'limidan foydalanishingiz mumkin.",
      category: "support",
    },
    {
      question: "Kursni tugatgach sertifikat olish mumkinmi?",
      answer:
        "Ha, kursni muvaffaqiyatli tugatgan barcha o'quvchilar xalqaro tan olingan sertifikat bilan taqdirlanadi. Sertifikatlar elektron shaklda bepul, qog'oz shaklda esa qo'shimcha to'lov evaziga taqdim etiladi.",
      category: "certificate",
    },
    {
      question: "Kurs materiallarini yuklab olish mumkinmi?",
      answer:
        "Ha, ko'pchilik kurs materiallarini (darsliklar, videolar, topshiriqlar) oflayn ko'rish uchun yuklab olishingiz mumkin. Bu imkoniyat har bir kurs uchun alohida ko'rsatilgan.",
      category: "materials",
    },
    {
      question: "Kurs narxlari qanday?",
      answer:
        "Kurs narxlari ularning mazmuni, davomiyligi va murakkabligiga qarab 199,000 so'mdan 1,500,000 so'mgacha bo'lishi mumkin. Aksiyalar va chegirmalar doimiy o'tkazilib turiladi.",
      category: "pricing",
    },
    {
      question: "Kursni muddati o'tib qolsa ham tamomlash mumkinmi?",
      answer:
        "Ha, kursni muddati o'tgan bo'lsa ham, qo'shimcha to'lov evaziga kirishni uzaytirish imkoniyati mavjud. Bunday holatda texnik yordam xizmatiga murojaat qilishingiz kerak.",
      category: "access",
    },
    {
      question: "Kursni pulni qaytarib olish mumkinmi?",
      answer:
        "Xarid qilgan kunidan boshlab 3 kun ichida kursga kirilmagan bo'lsa, to'liq pulni qaytarib olishingiz mumkin. 3 kundan keyin pul qaytarish amalga oshirilmaydi.",
      category: "refund",
    },
    {
      question: "Qanday qurilmalarda kurslarni ko'rish mumkin?",
      answer:
        "Kurslarni kompyuter, planshet yoki smartfonda, istalgan brauzer orqali ko'rishingiz mumkin. Shuningdek, ilovamizni Android va iOS qurilmalarga yuklab olishingiz mumkin.",
      category: "devices",
    },
  ];

  // Yordam kanallari
  const supportOptions = [
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Onlayn chat",
      description: "24/7 onlayn yordam xizmati",
      action: "Chatni boshlash",
      onClick: () => window.open("/chat", "_blank"),
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Telefon orqali",
      description: "+998 71 123 45 67",
      action: "Qo'ng'iroq qilish",
      onClick: () => window.open("tel:+998711234567"),
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: "Elektron pochta",
      description: "yordam@edupremium.uz",
      action: "Xabar yuborish",
      onClick: () => window.open("mailto:yordam@edupremium.uz"),
    },
  ];

  // FAQ filtrlash
  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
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
            Yordam Markazi
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ko'p so'raladigan savollar va tez yordam olish imkoniyati
          </p>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Ko'p So'raladigan Savollar
          </h2>
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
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
            ))}
          </div>
        </motion.div>

        {/* Yordam kanallari */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {supportOptions.map((option, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full text-indigo-600 mb-4">
                {option.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {option.title}
              </h3>
              <p className="text-gray-600 mb-4">{option.description}</p>
              <button
                className="text-indigo-600 font-medium hover:text-indigo-800"
                onClick={option.onClick}
              >
                {option.action}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Help;
