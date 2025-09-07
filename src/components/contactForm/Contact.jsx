import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  CheckCircle,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Xatoliklarni tozalash
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Ism kiritilishi shart";
    if (!formData.email) newErrors.email = "Email kiritilishi shart";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email formati noto'g'ri";
    if (!formData.subject.trim()) newErrors.subject = "Mavzu kiritilishi shart";
    if (!formData.message.trim()) newErrors.message = "Xabar kiritilishi shart";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendMessageToTelegram = async (formData) => {
    // Telegram bot tokeni va chat ID sini o'z botingizga moslang
    const botToken = "8343626051:AAFiNc7adqFjyPPFatjwF7NmfYSVczWWqjE";
    const chatId = "8021902374";

    const text = `📨 *Yangi Xabar* 📨
    
👤 *Ismi:* ${formData.name}
📧 *Email:* ${formData.email}
📋 *Mavzu:* ${formData.subject}
📝 *Xabar:*
${formData.message}

⏰ *Vaqt:* ${new Date().toLocaleString("uz-UZ")}`;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: text,
            parse_mode: "Markdown",
          }),
        }
      );

      const data = await response.json();
      return data.ok;
    } catch (error) {
      console.error("Telegram xabar yuborishda xatolik:", error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      try {
        // Telegramga xabar yuborish
        const telegramSuccess = await sendMessageToTelegram(formData);

        if (telegramSuccess) {
          console.log("Xabar Telegramga muvaffaqiyatli yuborildi");
        } else {
          console.log("Telegramga xabar yuborish muvaffaqiyatsiz tugadi");
        }

        // Formani tozalash
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });

        setIsSubmitted(true);
      } catch (error) {
        console.error("Xabar yuborishda xatolik:", error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6 text-indigo-600" />,
      title: "Telefon",
      content: "+998 90 123 45 67",
      description: "Dushanbadan Jumagacha 9:00 - 18:00",
    },
    {
      icon: <Mail className="h-6 w-6 text-indigo-600" />,
      title: "Email",
      content: "info@edupremium.uz",
      description: "Har qanday savol uchun yozing",
    },
    {
      icon: <MapPin className="h-6 w-6 text-indigo-600" />,
      title: "Manzil",
      content: "Toshkent shahar, Yunusobod tumani",
      description: "Bizni ofisimizda ziyorat qiling",
    },
    {
      icon: <Clock className="h-6 w-6 text-indigo-600" />,
      title: "Ish vaqtimiz",
      content: "Dushanba - Juma: 9:00 - 18:00",
      description: "Shanba va Yakshanba: dam olish kuni",
    },
  ];

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="h-5 w-5" />, href: "#", label: "Twitter" },
    { icon: <Instagram className="h-5 w-5" />, href: "#", label: "Instagram" },
    { icon: <Linkedin className="h-5 w-5" />, href: "#", label: "LinkedIn" },
    { icon: <Youtube className="h-5 w-5" />, href: "#", label: "YouTube" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-6 md:px-20 py-16">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-10 mb-16"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent h-15 cursor-default"
        >
          Biz bilan Bog'laning
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed cursor-default"
        >
          Har qanday savol, taklif yoki hamkorlik uchun quyidagi ma'lumotlar
          orqali biz bilan bog'lanishingiz mumkin
        </motion.p>
      </motion.header>

      <div className="max-w-6xl mx-auto">
        {/* Contact Information */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {contactInfo.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="bg-white p-6 rounded-2xl shadow-lg text-center border border-gray-100 hover:shadow-xl transition-shadow cursor-pointer"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 cursor-default">
                {item.title}
              </h3>
              <p className="text-gray-700 font-medium mb-1 cursor-default">
                {item.content}
              </p>
              <p className="text-gray-500 text-sm cursor-default">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0}
            variants={fadeUp}
            className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 cursor-default">
              Xabar Yuborish
            </h2>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2 cursor-default">
                  Xabaringiz yuborildi!
                </h3>
                <p className="text-gray-600 cursor-default">
                  Tez orada sizga javob qaytaramiz. Rahmat!
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer"
                >
                  Yangi xabar yuborish
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2 cursor-default">
                      Ismingiz
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full p-3 border ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer`}
                      placeholder="Ismingiz"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 cursor-default">
                      Email manzil
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full p-3 border ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer`}
                      placeholder="siz@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 cursor-default">
                      Mavzu
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`w-full p-3 border ${
                        errors.subject ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer`}
                      placeholder="Xabar mavzusi"
                    />
                    {errors.subject && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 cursor-default">
                      Xabar
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="5"
                      className={`w-full p-3 border ${
                        errors.message ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer`}
                      placeholder="Xabaringizni yozing..."
                    ></textarea>
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full ${
                      isSubmitting
                        ? "bg-indigo-400 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-700 cursor-pointer"
                    } text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center`}
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Yuborilmoqda...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" /> Xabar Yuborish
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Map and Social Links */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={1}
            variants={fadeUp}
            className="space-y-8"
          >
            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 cursor-default">
                Bizning Manzil
              </h2>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden cursor-pointer">
                <div className="w-full h-full flex items-center justify-center bg-indigo-100 hover:bg-indigo-200 transition-colors">
                  <MapPin className="h-12 w-12 text-indigo-600" />
                  <p className="ml-2 text-indigo-800 font-medium">
                    Xaritada ko'rsatish
                  </p>
                </div>
              </div>
              <p className="mt-4 text-gray-600 cursor-default">
                Toshkent shahar, Yunusobod tumani, 21-uy. Bizni ofisimizga
                tashrif buyurishingiz mumkin.
              </p>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 cursor-default">
                Ijtimoiy Tarmoqlarda
              </h2>
              <p className="text-gray-600 mb-4 cursor-default">
                Bizning ijtimoiy tarmoqlarimizga obuna bo'ling va yangiliklardan
                xabardor bo'ling
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    whileHover={{ y: -5 }}
                    className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
