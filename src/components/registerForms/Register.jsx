import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaCheckCircle,
  FaArrowLeft,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate(); // useNavigate hook'ini ishlatish

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Telefon raqamini formati
    if (name === "phone") {
      // Faqat raqam va + belgisiga ruxsat berish
      const formattedValue = value.replace(/[^0-9+]/g, "");
      setFormData({
        ...formData,
        [name]: formattedValue,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }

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

    if (!formData.name.trim())
      newErrors.name = "Ism familiya kiritilishi shart";
    else if (formData.name.trim().length < 3)
      newErrors.name =
        "Ism familiya kamida 3 ta belgidan iborat bo'lishi kerak";

    if (!formData.email) newErrors.email = "Email kiritilishi shart";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email formati noto'g'ri";

    if (!formData.phone) newErrors.phone = "Telefon raqam kiritilishi shart";
    else if (!/^\+?[0-9]{9,15}$/.test(formData.phone))
      newErrors.phone = "Telefon raqam formati noto'g'ri";

    if (!formData.password) newErrors.password = "Parol kiritilishi shart";
    else if (formData.password.length < 8)
      newErrors.password = "Parol kamida 8 ta belgidan iborat bo'lishi kerak";
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password))
      newErrors.password =
        "Parol kamida bitta katta harf, bitta kichik harf va raqamdan iborat bo'lishi kerak";

    if (!formData.confirmPassword)
      newErrors.confirmPassword = "Parolni tasdiqlash kiritilishi shart";
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Parollar mos kelmadi";

    if (!acceptedTerms)
      newErrors.terms = "Foydalanish shartlarini qabul qilishingiz kerak";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      // Simulyatsiya qilingan API so'rovi
      setTimeout(() => {
        // Foydalanuvchi ma'lumotlarini localStorage'ga saqlash
        const userData = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          // Parolni xavfsiz saqlash uchun real loyihada heshlab saqlash kerak
          password: formData.password,
          registeredAt: new Date().toISOString(),
        };

        // LocalStorage'ga foydalanuvchi ma'lumotlarini saqlash
        localStorage.setItem("userData", JSON.stringify(userData));

        // Foydalanuvchini ro'yxatdan o'tkazganligini belgilash
        localStorage.setItem("isRegistered", "true");

        console.log("Form data saved to localStorage:", userData);

        // Muvaffaqiyatli ro'yxatdan o'tish xabari
        alert(
          "Ro'yxatdan muvaffaqiyatli o'tdingiz! Login sahifasiga yo'naltirilmoqdasiz."
        );

        // Login sahifasiga yo'naltirish
        navigate("/login");

        setIsSubmitting(false);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 px-6 md:px-20 py-16">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center pt-5 mb-12"
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent h-15"
        >
          Ro'yxatdan O'tish
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
        >
          Bir necha daqiqa vaqt sarflab, o'z karyerangizni rivojlantirishni
          boshlang
        </motion.p>
      </motion.header>

      {/* Registration Form */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
      >
        <motion.form custom={0} variants={fadeUp} onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Shaxsiy ma'lumotlaringiz
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Ism Familiya</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`pl-10 w-full p-3 border ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="Ismingiz va familiyangiz"
                  required
                />
              </div>
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Email manzil</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`pl-10 w-full p-3 border ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="siz@example.com"
                  required
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Telefon raqam</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaPhone className="text-gray-400" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`pl-10 w-full p-3 border ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="+998901234567"
                  required
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Parol</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`pl-10 pr-10 w-full p-3 border ${
                    errors.password ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="Kamida 8 ta belgi"
                  required
                  minLength="8"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Parolni tasdiqlash
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`pl-10 pr-10 w-full p-3 border ${
                    errors.confirmPassword
                      ? "border-red-500"
                      : "border-gray-300"
                  } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="Parolni qayta kiriting"
                  required
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-600"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <div className="flex items-start mt-4">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={() => setAcceptedTerms(!acceptedTerms)}
                  className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="terms" className="text-gray-700">
                  Men{" "}
                  <Link to="/terms" className="text-indigo-600 hover:underline">
                    foydalanish shartlari
                  </Link>{" "}
                  va{" "}
                  <Link
                    to="/privacy"
                    className="text-indigo-600 hover:underline"
                  >
                    maxfiylik siyosati
                  </Link>{" "}
                  bilan tanishdim va roziman
                </label>
                {errors.terms && (
                  <p className="text-red-500 text-sm mt-1">{errors.terms}</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${
                isSubmitting
                  ? "bg-indigo-400"
                  : "bg-indigo-600 hover:bg-indigo-700"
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
                  Qayta islanmoqda...
                </>
              ) : (
                <>
                  <FaCheckCircle className="mr-2" /> Ro'yxatdan O'tish
                </>
              )}
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Hisobingiz bormi?{" "}
              <Link
                to="/login"
                className="text-indigo-600 font-medium hover:underline"
              >
                Tizimga kirish
              </Link>
            </p>
          </div>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default Register;
