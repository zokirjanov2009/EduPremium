import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
} from "lucide-react";

const GlobalAIChat = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Salom! Men EduPremium AI yordamchisiman. Sizga qanday yordam bera olaman?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [feedback, setFeedback] = useState({});
  const chatContainerRef = useRef(null);

  // Ma'lumotlar bazasi - turli mavzular bo'yicha savol-javoblar
  const knowledgeBase = {
    greeting: {
      patterns: [
        "salom",
        "hello",
        "hi",
        "assalom",
        "good morning",
        "good afternoon",
        "good evening",
      ],
      responses: [
        "Salom! EduPremium AI yordamchisiga xush kelibsiz. Sizga qanday yordam bera olaman?",
        "Salom! Qanday yordam bera olaman?",
        "Assalomu alaykum! EduPremiumda sizga yordam berishdan xursandman.",
      ],
    },
    thanks: {
      patterns: [
        "rahmat",
        "thanks",
        "thank you",
        "tashakkur",
        "katta rahmat",
        "charchadingiz",
      ],
      responses: [
        "Sizga yordam bera olganimdan xursandman! Yana savollaringiz bo'lsa, bemalol so'rang.",
        "Rahmat! Agar yana savollaringiz bo'lsa, men bu yerdaman.",
        "Har qanday vaqt yordam berishga tayyorman. Yana savollaringiz bo'lsa, so'rang.",
      ],
    },
    courses: {
      patterns: [
        "kurs",
        "course",
        "dars",
        "o'qish",
        "ta'lim",
        "o'quv",
        "study",
        "training",
      ],
      responses: [
        "Bizda dasturlash, dizayn, marketing, biznes va boshqa ko'plab kurslar mavjud. Qaysi sohaga qiziqasiz?",
        "EduPremiumda 100 dan ortiq turli kurslar mavjud. Qanday yo'nalish sizni qiziqtiradi?",
        "Kurslarimiz boshlang'ich, o'rta va yuqori darajalarga bo'lingan. Qaysi darajada o'qimoqchisiz?",
      ],
    },
    programming: {
      patterns: [
        "dasturlash",
        "programming",
        "kod",
        "html",
        "javascript",
        "css",
        "react js",
        "node js",
        "web",
        "mobile",
      ],
      responses: [
        "Dasturlash bo'yicha bizda HTML, JavaScript, Css, React js, Node js kabi tillar va Web, Mobile, Kiberxavfsizlik yo'nalishlari mavjud.",
        "Dasturlash kurslarimizda siz nazariy bilimlardan tashqari, amaliy loyihalar ham qilasiz va mentorlar tomonidan qo'llab-quvvatlanasisiz.",
        "Dasturlashni noldan o'rganmoqchimisiz yoki bilimingizni takomillashtirmoqchimisiz?",
      ],
    },
    design: {
      patterns: [
        "dizayn",
        "design",
        "grafik",
        "graphic",
        "ui",
        "ux",
        "figma",
        "photoshop",
        "illustrator",
      ],
      responses: [
        "Dizayn bo'yicha bizda Grafik dizayn, Veb-dizayn, UI/UX dizayn va Motion dizayn kurslari mavjud.",
        "Dizayn kurslarimizda siz zamonaviy dizayn dasturlari va usullarini o'rganasiz.",
        "Dizayn sohasida qaysi yo'nalish sizni qiziqtiradi? Grafik, veb yoki UI/UX dizayn?",
      ],
    },
    price: {
      patterns: [
        "narx",
        "narxi",
        "price",
        "cost",
        "qancha",
        "tulov",
        "to'lov",
        "chegirma",
        "discount",
        "aksiya",
      ],
      responses: [
        "Kurslarimizning narxlari 199,000 so'mdan 1,500,000 so'mgacha. Hozirda yangi o'quvchilar uchun 15% chegirma mavjud!",
        "Kurs narxlari ularning davomiyligi va murakkabligiga qarab farq qiladi. Qaysi kurs haqida ma'lumot olmoqchisiz?",
        "Bizda turli chegirmalar va aksiyalar doimiy o'tkazilib turiladi. Joriy chegirmalar haqida ma'lumot olish uchun 'chegirma' deb yozing.",
      ],
    },
    duration: {
      patterns: [
        "davomiylik",
        "davom",
        "duration",
        "necha",
        "vaqt",
        "oy",
        "hafta",
        "kun",
        "muddati",
      ],
      responses: [
        "Kurslarimizning davomiyligi 2 haftadan 6 oygacha. Masalan, 'Web dasturlash asoslari' kursi 3 oy davom etadi.",
        "Kurs davomiyligi uning mazmuni va darajasiga bog'liq. O'rtacha kurslar 2-4 oy davom etadi.",
        "Har bir kursning aniq davomiyligi uning sahifasida ko'rsatilgan. Qaysi kurs haqida ma'lumot olmoqchisiz?",
      ],
    },
    certificate: {
      patterns: [
        "sertifikat",
        "certificate",
        "guvohnoma",
        "diplom",
        "tamomlagandan keyin",
      ],
      responses: [
        "Ha, kursni muvaffaqiyatli tugatgan barcha o'quvchilar xalqaro tan olingan sertifikat bilan taqdirlanadi.",
        "Sertifikatlar elektron shaklda bepul, qog'oz shaklda esa qo'shimcha to'lov evaziga taqdim etiladi.",
        "Bizning sertifikatlarimiz ish beruvchilar tomonidan tan olinadi va karyerangizni rivojlantirishga yordam beradi.",
      ],
    },
    mentor: {
      patterns: [
        "mentor",
        "ustoz",
        "o'qituvchi",
        "teacher",
        "treiner",
        "ko'rsatma",
        "yordam",
        "support",
      ],
      responses: [
        "Bizning mentorlarimiz o'z sohalarining tajribali mutaxassislari bo'lib, 3 yildan 15 yilgacha ish tajribasiga ega.",
        "Har bir kursda mentor bilan shaxsiy maslahatlashish vaqtlari belgilanadi. Shuningdek, siz har qanday payt savollaringizni berishingiz mumkin.",
        "Mentorlarimiz sizning muvaffaqiyatingiz uchun doimo yonashingizda bo'lishadi va amaliy maslahatlar berishadi.",
      ],
    },
    payment: {
      patterns: [
        "to'lov",
        "tulov",
        "payment",
        "bank",
        "karta",
        "click",
        "payme",
        "apelsin",
        "humo",
        "uzcard",
      ],
      responses: [
        "To'lovni bank kartasi (Visa, Mastercard, Humo, Uzcard), elektron hamyon (Payme, Click, Apelsin) yoki bank orqali amalga oshirishingiz mumkin.",
        "Barcha to'lov usullari xavfsizlik standartlariga javob beradi. To'lov qilish uchun saytimizdagi 'Xarid qilish' bo'limidan foydalanishingiz mumkin.",
        "To'lovni bir marta yoki bo'lib-bo'lib amalga oshirishingiz mumkin. Qulay to'lov usulini tanlashingiz mumkin.",
      ],
    },
    refund: {
      patterns: [
        "pul qaytarish",
        "refund",
        "qaytarib olish",
        "bekor qilish",
        "cancel",
      ],
      responses: [
        "Xarid qilgan kunidan boshlab 3 kun ichida kursga kirilmagan bo'lsa, to'liq pulni qaytarib olishingiz mumkin.",
        "3 kundan keyin pul qaytarish amalga oshirilmaydi, lekin kursni boshqa shaxsga topshirish imkoniyati mavjud.",
        "Pul qaytarish jarayoni 5-7 ish kunida amalga oshiriladi. Batafsil ma'lumot uchun yordam xizmatiga murojaat qiling.",
      ],
    },
    contact: {
      patterns: [
        "bog'lanish",
        "contact",
        "aloqa",
        "telefon",
        "email",
        "manzil",
        "address",
        "locatsiya",
      ],
      responses: [
        "Biz bilan +998 71 123 45 67 telefon orqali, yordam@edupremium.uz email orqali yoki Toshkent shahridagi ofisimiz orqali bog'lanishingiz mumkin.",
        "Ish vaqti: Dushanbadan Shanbagacha soat 9:00 dan 18:00 gacha. Dam olish kunlari: Shanba va Yakshanba.",
        "Qo'ng'iroq qilish, email yuborish yoki ofisimizga tashrif buyurish orqali biz bilan bog'lanishingiz mumkin.",
      ],
    },
    default: {
      responses: [
        "Sizning savolingizni tushundim. Ko'p so'raladigan savollarimiz orasida sizga mos keladigan ma'lumot topdim. Quyidagi mavzular bo'yicha yordam bera olaman: kurslar, narxlar, to'lov usullari, mentorlar, sertifikatlar va boshqalar. Yoki bizning yordam xodimlarimizga murojaat qilishingiz mumkin.",
        "Sizning so'rovingizni tushunmadim. Iltimos, batafsilroq yozing yoki quyidagi mavzulardan birini tanlang: kurslar haqida ma'lumot, narxlar, to'lov usullari, mentorlar, sertifikatlar.",
        "Kechirasiz, savolingizni to'liq tushunolmadim. Quyidagi mavzular bo'yicha yordam bera olaman: dasturlash kurslari, dizayn kurslari, biznes kurslari, narxlar va chegirmalar, to'lov usullari, mentorlar bilan bog'lanish.",
      ],
    },
  };

  // AI yordamchisi javob generatsiyasi
  const generateAIResponse = (message) => {
    const lowerMessage = message.toLowerCase();

    // Mavzuni aniqlash
    let matchedTopic = "default";

    for (const [topic, data] of Object.entries(knowledgeBase)) {
      if (topic !== "default") {
        for (const pattern of data.patterns) {
          if (lowerMessage.includes(pattern)) {
            matchedTopic = topic;
            break;
          }
        }
        if (matchedTopic !== "default") break;
      }
    }

    // Tasodifiy javob tanlash
    const responses = knowledgeBase[matchedTopic].responses;
    const randomIndex = Math.floor(Math.random() * responses.length);

    return responses[randomIndex];
  };

  // Xabar yuborish
  const handleSendMessage = () => {
    if (inputMessage.trim() === "") return;

    // Foydalanuvchi xabarini qo'shish
    const userMessage = {
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages([...messages, userMessage]);
    setInputMessage("");

    // AI javobini generatsiya qilish
    setIsTyping(true);
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      const aiMessage = {
        text: aiResponse,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Tasodifiy kutish vaqti
  };

  // Chatni yopish
  const handleCloseChat = () => {
    setIsChatOpen(false);
    setMessages([
      {
        text: "Salom! Men EduPremium AI yordamchisiman. Sizga qanday yordam bera olaman?",
        sender: "ai",
        timestamp: new Date(),
      },
    ]);
    setFeedback({});
  };

  // Chatni qayta boshlash
  const handleRestartChat = () => {
    setMessages([
      {
        text: "Salom! Men EduPremium AI yordamchisiman. Sizga qanday yordam bera olaman?",
        sender: "ai",
        timestamp: new Date(),
      },
    ]);
    setFeedback({});
  };

  // Fikr-qoldirish (like/dislike)
  const handleFeedback = (messageIndex, isPositive) => {
    setFeedback((prev) => ({
      ...prev,
      [messageIndex]: isPositive,
    }));
  };

  // Enter bosganda xabar yuborish
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  // Chat oynasi ochilganda pastga aylantirish
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Format time
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Tez javoblar tugmalari
  const quickReplies = [
    "Kurslar haqida ma'lumot",
    "Narxlar va chegirmalar",
    "To'lov usullari",
    "Mentorlar bilan bog'lanish",
    "Sertifikat haqida",
  ];

  return (
    <>
      {/* AI Yordamchi Chat */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed bottom-6 right-6 w-96 h-[550px] bg-white rounded-xl shadow-2xl flex flex-col z-50 border border-gray-200"
          >
            {/* Chat sarlavhasi */}
            <div className="bg-indigo-600 text-white p-4 rounded-t-xl flex justify-between items-center">
              <div className="flex items-center">
                <Bot className="h-6 w-6 mr-2" />
                <div>
                  <h3 className="font-semibold">AI Yordamchi</h3>
                  <p className="text-xs opacity-80">Online</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleRestartChat}
                  className="text-white hover:text-gray-200 p-1"
                  title="Suhbatni qayta boshlash"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
                <button
                  onClick={handleCloseChat}
                  className="text-white hover:text-gray-200 p-1"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Xabarlar */}
            <div
              ref={chatContainerRef}
              className="flex-1 p-4 overflow-y-auto bg-gray-50"
            >
              {messages.map((message, index) => (
                <div key={index} className="mb-4">
                  <div
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-lg ${
                        message.sender === "user"
                          ? "bg-indigo-600 text-white"
                          : "bg-white text-gray-800 border border-gray-200"
                      }`}
                    >
                      <div className="text-sm">{message.text}</div>
                      <div
                        className={`text-xs mt-1 ${
                          message.sender === "user"
                            ? "text-indigo-200"
                            : "text-gray-500"
                        }`}
                      >
                        {formatTime(message.timestamp)}
                      </div>
                    </div>
                  </div>

                  {/* Fikr-qoldirish tugmalari (faqat AI javoblari uchun) */}
                  {message.sender === "ai" && (
                    <div className="flex justify-start mt-1 ml-1 space-x-2">
                      <button
                        onClick={() => handleFeedback(index, true)}
                        className={`p-1 rounded ${
                          feedback[index] === true
                            ? "text-green-500 bg-green-100"
                            : "text-gray-400 hover:text-green-500"
                        }`}
                        title="Foydali javob"
                      >
                        <ThumbsUp className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => handleFeedback(index, false)}
                        className={`p-1 rounded ${
                          feedback[index] === false
                            ? "text-red-500 bg-red-100"
                            : "text-gray-400 hover:text-red-500"
                        }`}
                        title="Foydali emas"
                      >
                        <ThumbsDown className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start mb-4">
                  <div className="bg-white text-gray-800 border border-gray-200 max-w-xs p-3 rounded-lg">
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce mr-1"></div>
                      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce mr-1 delay-100"></div>
                      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                      <span className="text-xs ml-2">Javob yozilmoqda...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Tez javoblar tugmalari */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 bg-gray-100 border-t border-gray-200">
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setInputMessage(reply);
                        setTimeout(() => handleSendMessage(), 100);
                      }}
                      className="text-xs bg-white border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-50 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input maydoni */}
            <div className="p-4 border-t border-gray-200 bg-white rounded-b-xl">
              <div className="flex">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Xabaringizni yozing..."
                  className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  disabled={isTyping}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={isTyping || inputMessage.trim() === ""}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-r-lg hover:bg-indigo-700 transition-colors disabled:bg-indigo-300 disabled:cursor-not-allowed"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                AI yordamchi - savollaringizga tez va aniq javob beradi
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chatni ochish tugmasi */}
      {!isChatOpen && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-colors z-40 flex items-center justify-center"
          aria-label="AI yordamchi bilan suhbatlashish"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
            AI
          </span>
        </motion.button>
      )}
    </>
  );
};

export default GlobalAIChat;
