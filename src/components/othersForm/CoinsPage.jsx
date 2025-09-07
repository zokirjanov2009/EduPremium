import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Coins,
  Award,
  Clock,
  Crown,
  Gift,
  Sparkles,
  Zap,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Star,
  Trophy,
  Coffee,
  BookOpen,
  Headphones,
  Video,
  Users,
  Share2,
  Heart,
  Smile,
  Rocket,
  Lightbulb,
  Target,
  Bell,
  Calendar,
  TrendingUp,
} from "lucide-react";

// Animatsiya variantlari
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

const popIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// Stats Card Component
const StatsCard = ({ icon, title, value, subtitle, color = "gray" }) => {
  const colorClasses = {
    yellow: "text-yellow-500",
    green: "text-green-500",
    blue: "text-blue-500",
    purple: "text-purple-500",
    indigo: "text-indigo-500",
    pink: "text-pink-500",
    gray: "text-gray-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center text-center hover:shadow-lg transition-shadow"
    >
      <div className={`mb-4 ${colorClasses[color]}`}>{icon}</div>
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
    </motion.div>
  );
};

// Task Item Component
const TaskItem = ({ task, completeTask, isPremium, showWarning }) => {
  const [isExpired, setIsExpired] = useState(false);

  const isLocked = task.premiumOnly && !isPremium;

  const handleClick = () => {
    if (isLocked) {
      alert("Bu vazifa faqat Premium foydalanuvchilar uchun!");
    } else if (task.requiresCompletion && !task.completed) {
      alert("Vazifa shartlari bajarilmadi! Masalan videoni tomosha qiling.");
    } else {
      completeTask(task.id);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className={`p-4 rounded-lg mb-3 flex justify-between items-center ${
        task.completed
          ? "bg-green-50 border border-green-200"
          : isLocked
          ? "bg-gray-100 border border-gray-300"
          : showWarning
          ? "bg-orange-50 border border-orange-200"
          : "bg-white border border-gray-200 hover:border-indigo-300"
      } transition-all`}
    >
      <div className="flex items-center">
        <div className="mr-3">
          {task.completed ? (
            <CheckCircle className="h-5 w-5 text-green-500" />
          ) : isLocked ? (
            <Crown className="h-5 w-5 text-yellow-500" />
          ) : (
            <div className="h-5 w-5 rounded-full border-2 border-gray-300"></div>
          )}
        </div>
        <div>
          <div className="flex items-center">
            <span
              className={`${
                task.completed ? "line-through text-gray-500" : "text-gray-800"
              }`}
            >
              {task.title}
            </span>
            {task.premiumOnly && (
              <Crown className="h-4 w-4 ml-2 text-yellow-500" />
            )}
          </div>
          <div className="text-sm text-gray-500 flex items-center">
            <Coins className="h-3 w-3 mr-1 text-yellow-500" />
            <span>{task.coins} coins</span>
            {task.timeLimit && (
              <span className="ml-3 flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {task.timeLimit}
              </span>
            )}
          </div>
          {showWarning && !task.completed && !isLocked && (
            <div className="flex items-center mt-1 text-orange-600 text-xs">
              <AlertTriangle className="h-3 w-3 mr-1" />
              <span>Bu vazifani bajarishni unutmang!</span>
            </div>
          )}
        </div>
      </div>
      <button
        onClick={handleClick}
        disabled={task.completed || isLocked}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
          task.completed
            ? "bg-green-100 text-green-800"
            : isLocked
            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            : showWarning
            ? "bg-orange-100 text-orange-700 hover:bg-orange-200"
            : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
        }`}
      >
        {task.completed ? "Bajarildi" : isLocked ? "Premium kerak" : "Bajarish"}
      </button>
    </motion.div>
  );
};

// Gift Item Component
const GiftItem = ({ gift, onRedeem, userCoins }) => {
  const canAfford = userCoins >= gift.price;

  return (
    <motion.div
      variants={popIn}
      className="bg-white rounded-xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all"
    >
      <div className="flex items-start mb-3">
        <div className={`p-2 rounded-lg ${gift.color} mr-3`}>{gift.icon}</div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800">{gift.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{gift.description}</p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <Coins className="h-4 w-4 text-yellow-500 mr-1" />
          <span className={canAfford ? "text-gray-700" : "text-red-500"}>
            {gift.price}
          </span>
        </div>

        <button
          onClick={() => onRedeem(gift.id)}
          disabled={!canAfford}
          className={`px-3 py-1 rounded-lg text-sm font-medium flex items-center ${
            canAfford
              ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          <ShoppingBag className="h-4 w-4 mr-1" />
          Sotib olish
        </button>
      </div>
    </motion.div>
  );
};

// Warning Notification Component
const WarningNotification = ({ message, onClose, type = "warning" }) => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 flex items-center ${
      type === "warning"
        ? "bg-orange-100 border-l-4 border-orange-500 text-orange-700"
        : type === "success"
        ? "bg-green-100 border-l-4 border-green-500 text-green-700"
        : "bg-red-100 border-l-4 border-red-500 text-red-700"
    }`}
  >
    {type === "warning" ? (
      <AlertTriangle className="h-5 w-5 mr-2" />
    ) : type === "success" ? (
      <CheckCircle className="h-5 w-5 mr-2" />
    ) : (
      <XCircle className="h-5 w-5 mr-2" />
    )}
    <p className="text-sm font-medium">{message}</p>
    <button
      onClick={onClose}
      className="ml-4 text-gray-500 hover:text-gray-700"
    >
      &times;
    </button>
  </motion.div>
);

// Asosiy Coins Page
const CoinsPage = () => {
  const [userCoins, setUserCoins] = useState(250);
  const [dailyStreak, setDailyStreak] = useState(3);
  const [level, setLevel] = useState(2);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [isPremium, setIsPremium] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [notification, setNotification] = useState(null);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const [inactiveTimer, setInactiveTimer] = useState(null);
  const [activeTab, setActiveTab] = useState("tasks");
  const [ownedGifts, setOwnedGifts] = useState([]);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Video darsni tomosha qilish",
      coins: 15,
      completed: false,
      requiresCompletion: true,
      timeLimit: "30 daqiqa",
    },
    {
      id: 2,
      title: "Mini-testni bajarish",
      coins: 20,
      completed: false,
      requiresCompletion: true,
    },
    {
      id: 3,
      title: "Kunlik topshiriq",
      coins: 10,
      completed: false,
      timeLimit: "24 soat",
    },
    {
      id: 4,
      title: "Do'stni taklif qilish",
      coins: 30,
      completed: false,
    },
    {
      id: 5,
      title: "Premium topshiriq",
      coins: 50,
      completed: false,
      premiumOnly: true,
    },
    {
      id: 6,
      title: "3 kun ketma-ket kirish",
      coins: 25,
      completed: false,
      streakRequired: 3,
    },
  ]);

  const gifts = [
    {
      id: 1,
      name: "Premium Kursga Kirish",
      description: "1 oyga premium kursga kirish",
      price: 200,
      icon: <Crown className="h-5 w-5 text-yellow-500" />,
      color: "bg-yellow-100",
    },
    {
      id: 2,
      name: "Qo'shimcha Video Dars",
      description: "Maxsus video darslik",
      price: 75,
      icon: <Video className="h-5 w-5 text-blue-500" />,
      color: "bg-blue-100",
    },
    {
      id: 3,
      name: "Shaxsiy Maslahat",
      description: "Mentordan 30 daqiqalik maslahat",
      price: 150,
      icon: <Users className="h-5 w-5 text-green-500" />,
      color: "bg-green-100",
    },
    {
      id: 4,
      name: "Kitob Sovg'asi",
      description: "Dasturlash bo'yicha elektron kitob",
      price: 100,
      icon: <BookOpen className="h-5 w-5 text-purple-500" />,
      color: "bg-purple-100",
    },
    {
      id: 5,
      name: "Chegirma Kupon",
      description: "Keyingi kurs uchun 20% chegirma",
      price: 120,
      icon: <TrendingUp className="h-5 w-5 text-red-500" />,
      color: "bg-red-100",
    },
    {
      id: 6,
      name: "Maxsus Badge",
      description: "Profilingizda ko'rsatiladigan maxsus badge",
      price: 80,
      icon: <Star className="h-5 w-5 text-pink-500" />,
      color: "bg-pink-100",
    },
  ];

  // Faollikni kuzatish
  useEffect(() => {
    const handleActivity = () => {
      setLastActivity(Date.now());
    };

    window.addEventListener("mousemove", handleActivity);
    window.addEventListener("keypress", handleActivity);
    window.addEventListener("click", handleActivity);

    return () => {
      window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("keypress", handleActivity);
      window.removeEventListener("click", handleActivity);
    };
  }, []);

  // Har 30 soniyada vazifalarni tekshirish
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const inactiveTime = now - lastActivity;

      // Agar foydalanuvchi 1 daqiqa harakatsiz bo'lsa va vazifalar bajarilmagan bo'lsa
      if (inactiveTime > 60000 && completedTasks.length === 0) {
        setShowWarning(true);
        setNotification({
          message: "Vazifalarni bajarishni boshlashingiz uchun ajoyib vaqt!",
          type: "warning",
        });

        // 5 soniyadan so'ng bildirishnomani yopish
        setTimeout(() => {
          setNotification(null);
        }, 5000);
      }

      // Agar foydalanuvchi faol bo'lsa lekin vazifalar bajarilmagan bo'lsa
      if (inactiveTime < 10000 && completedTasks.length < tasks.length / 2) {
        setShowWarning(true);
      } else {
        setShowWarning(false);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [lastActivity, completedTasks.length, tasks.length]);

  const completeTask = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task.completed) {
      setUserCoins((prev) => prev + task.coins);
      setCompletedTasks((prev) => [...prev, taskId]);

      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, completed: true } : t))
      );

      if (taskId === 3) {
        setDailyStreak((prev) => prev + 1);
      }

      // Muvaffaqiyatli bajarilganida bildirishnoma
      setNotification({
        message: `Tabriklaymiz! Siz ${task.coins} coin qo'lga kiritdingiz.`,
        type: "success",
      });

      setTimeout(() => {
        setNotification(null);
      }, 3000);
    }
  };

  const buyPremium = () => {
    if (userCoins >= 1000 && !isPremium) {
      setUserCoins((prev) => prev - 1000);
      setIsPremium(true);

      setNotification({
        message: "Tabriklaymiz! Siz Premium a'zolikka ega bo'ldingiz.",
        type: "success",
      });

      setTimeout(() => {
        setNotification(null);
      }, 3000);
    } else if (userCoins < 1000) {
      setNotification({
        message: "Sizda Premium sotib olish uchun yetarli coin yo'q.",
        type: "error",
      });

      setTimeout(() => {
        setNotification(null);
      }, 3000);
    }
  };

  const redeemGift = (giftId) => {
    const gift = gifts.find((g) => g.id === giftId);

    if (userCoins >= gift.price) {
      setUserCoins((prev) => prev - gift.price);
      setOwnedGifts((prev) => [...prev, giftId]);

      setNotification({
        message: `Tabriklaymiz! Siz "${gift.name}" sovg'asini sotib oldingiz.`,
        type: "success",
      });
    } else {
      setNotification({
        message: "Sizda bu sovg'ani sotib olish uchun yetarli coin yo'q.",
        type: "error",
      });
    }

    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Vazifalarni bajarishga undovchi funksiya
  const encourageTaskCompletion = () => {
    const incompleteTasks = tasks.filter((task) => !task.completed);
    if (incompleteTasks.length > 0) {
      const randomTask =
        incompleteTasks[Math.floor(Math.random() * incompleteTasks.length)];

      setNotification({
        message: `"${randomTask.title}" vazifasini bajarib, ${randomTask.coins} coin olishingiz mumkin!`,
        type: "warning",
      });

      setTimeout(() => {
        setNotification(null);
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-6 md:px-20 py-16">
      {/* Ogohlantirish bildirishnomalari */}
      {notification && (
        <WarningNotification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-10 mb-12"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-4xl md:text-5xl font-extrabold tracking-tight 
          bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent h-20"
        >
          Ballar va Sovg'alar Do'koni
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
        >
          Vazifalarni bajarib, coinlar yig'ing va mukofotlarga ega bo'ling!
        </motion.p>
      </motion.header>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatsCard
          icon={<Coins className="h-10 w-10" />}
          title="Jami Coinlar"
          value={userCoins}
          color="yellow"
        />
        <StatsCard
          icon={<Award className="h-10 w-10" />}
          title="Bajarilgan Vazifalar"
          value={completedTasks.length}
          subtitle={`Jami: ${tasks.length}`}
          color="green"
        />
        <StatsCard
          icon={<Clock className="h-10 w-10" />}
          title="Kunlik Streyk"
          value={dailyStreak}
          subtitle={
            dailyStreak >= 7
              ? "7 kunlik mukofot!"
              : `${7 - dailyStreak} kun qoldi`
          }
          color="blue"
        />
        <StatsCard
          icon={<Zap className="h-10 w-10" />}
          title="Daraja"
          value={level}
          subtitle={`Keyingi daraja: ${level * 100 - userCoins} coin`}
          color="purple"
        />
      </div>

      {/* Premium Banner */}
      {!isPremium && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          custom={2}
          variants={fadeUp}
          className="mb-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl shadow-xl p-6 text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <Crown className="h-8 w-8 mr-3" />
              <div>
                <h2 className="text-xl font-bold">Premium A'zolik</h2>
                <p className="text-yellow-100">
                  Maxsus topshiriqlar va mukofotlarga ega bo'ling!
                </p>
              </div>
            </div>
            <button
              onClick={buyPremium}
              disabled={userCoins < 1000}
              className={`px-6 py-3 rounded-lg font-bold flex items-center transition-all ${
                userCoins >= 1000
                  ? "bg-white text-yellow-600 hover:bg-gray-100 transform hover:scale-105"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              <Zap className="h-5 w-5 mr-2" />
              {userCoins >= 1000
                ? "1000 coin evaziga sotib olish"
                : "Coin yetarli emas"}
            </button>
          </div>
        </motion.div>
      )}

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("tasks")}
          className={`px-4 py-2 font-medium text-sm flex items-center mr-2 ${
            activeTab === "tasks"
              ? "border-b-2 border-indigo-500 text-indigo-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <Award className="h-4 w-4 mr-2" />
          Vazifalar
        </button>
        <button
          onClick={() => setActiveTab("gifts")}
          className={`px-4 py-2 font-medium text-sm flex items-center ${
            activeTab === "gifts"
              ? "border-b-2 border-indigo-500 text-indigo-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <Gift className="h-4 w-4 mr-2" />
          Sovg'alar Do'koni
        </button>
      </div>

      {/* Vazifalar */}
      {activeTab === "tasks" && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          custom={4}
          variants={fadeUp}
          className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 mb-8"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Award className="h-6 w-6 mr-2 text-green-600" />
              Vazifalar
            </h2>
            <button
              onClick={encourageTaskCompletion}
              className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-200 flex items-center transition-all"
            >
              <Zap className="h-4 w-4 mr-1" />
              Vazifa taklifi
            </button>
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">
                Jami: {completedTasks.length}/{tasks.length}
              </span>
              <span className="text-sm font-medium text-gray-700">
                <Coins className="h-4 w-4 inline mr-1 text-yellow-500" />
                {tasks
                  .filter((t) => !t.completed)
                  .reduce((sum, task) => sum + task.coins, 0)}{" "}
                coin olish mumkin
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                completeTask={completeTask}
                isPremium={isPremium}
                showWarning={showWarning}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Sovg'alar Do'koni */}
      {activeTab === "gifts" && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          custom={4}
          variants={fadeUp}
          className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 mb-8"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Gift className="h-6 w-6 mr-2 text-pink-600" />
              Sovg'alar Do'koni
            </h2>
            <div className="flex items-center bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg">
              <Coins className="h-4 w-4 mr-1 text-yellow-500" />
              <span className="font-medium">{userCoins}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gifts.map((gift) => (
              <GiftItem
                key={gift.id}
                gift={gift}
                onRedeem={redeemGift}
                userCoins={userCoins}
              />
            ))}
          </div>

          {ownedGifts.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Star className="h-5 w-5 mr-2 text-yellow-500" />
                Sotib olingan sovg'alar
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ownedGifts.map((giftId) => {
                  const gift = gifts.find((g) => g.id === giftId);
                  return (
                    <div
                      key={giftId}
                      className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center"
                    >
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span className="text-green-800">{gift.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Ogohlantirish paneli */}
      {showWarning && completedTasks.length < tasks.length / 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-6"
        >
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-orange-500 mr-2" />
            <h3 className="font-semibold text-orange-800">Diqqat!</h3>
          </div>
          <p className="text-orange-700 text-sm mt-1">
            Siz hali barcha vazifalarni bajarmagansiz. Vazifalarni bajarib,
            ko'proq coin yig'ing va ularni sovg'alar do'konida sarflang!
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default CoinsPage;
