import React, { useState, useEffect } from "react";
import {
  FaEnvelope,
  FaLock,
  FaSignInAlt,
  FaArrowLeft,
  FaEye,
  FaEyeSlash,
  FaUser,
  FaSignOutAlt,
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

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  const navigate = useNavigate();

  // Komponent yuklanganda localStorage'dan foydalanuvchi ma'lumotlarini o'qish
  useEffect(() => {
    const savedUserData = localStorage.getItem("userData");
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (savedUserData) {
      setUserData(JSON.parse(savedUserData));
    }

    if (isLoggedIn === "true") {
      setIsLoggedIn(true);
    }

    // Agar foydalanuvchi allaqachon kirgan bo'lsa, bosh sahifaga yo'naltirish
    if (isLoggedIn === "true") {
      navigate("/");
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear errors when typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }

    // Login xatolarini tozalash
    if (loginError) {
      setLoginError("");
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) newErrors.email = "Email kiritilishi shart";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email formati noto'g'ri";

    if (!formData.password) newErrors.password = "Parol kiritilishi shart";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoginError("");

    if (validateForm()) {
      // LocalStorage'dan foydalanuvchi ma'lumotlarini olish
      const savedUserData = localStorage.getItem("userData");

      if (savedUserData) {
        const user = JSON.parse(savedUserData);

        // Email va parolni tekshirish
        if (
          user.email === formData.email &&
          user.password === formData.password
        ) {
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("userData", JSON.stringify(user));

          // Navbar darhol yangilanishi uchun
          window.dispatchEvent(new Event("storage"));

          if (rememberMe) {
            localStorage.setItem("rememberMe", "true");
          } else {
            localStorage.removeItem("rememberMe");
          }

          navigate("/");
        } else {
          setLoginError("Email yoki parol noto'g'ri");
        }
      } else {
        setLoginError(
          "Siz ro'yxatdan o'tmagansiz. Iltimos, avval ro'yxatdan o'ting."
        );
      }
    }
  };

  const handleLogout = () => {
    // Chiqish funksiyasi
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setUserData(null);
    navigate("/login");
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Agar foydalanuvchi allaqachon kirgan bo'lsa, boshqa sahifaga yo'naltirish
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-indigo-50 flex items-center justify-center px-6">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="text-green-500 text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Siz allaqachon tizimga kirgansiz
          </h2>
          <p className="text-gray-600 mb-6">
            Bosh sahifaga yo'naltirilmoqdasiz...
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Bosh Sahifa
          </button>
          <button
            onClick={handleLogout}
            className="ml-4 bg-gray-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
          >
            Chiqish
          </button>
        </div>
      </div>
    );
  }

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
          Tizimga Kirish
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
        >
          Hisobingizga kiring va o'qishni davom eting
        </motion.p>
      </motion.header>

      {/* Login Form */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
      >
        <motion.form custom={0} variants={fadeUp} onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Hisob ma'lumotlaringiz
          </h2>

          {loginError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {loginError}
            </div>
          )}

          <div className="space-y-4">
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
                  placeholder="Parolingizni kiriting"
                  required
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-600"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="remember"
                  className="ml-2 block text-sm text-gray-700"
                >
                  Eslab qolish
                </label>
              </div>

              <Link
                to="/forgot-password"
                className="text-sm text-indigo-600 hover:text-indigo-800"
              >
                Parolni unutdingizmi?
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center"
            >
              <FaSignInAlt className="mr-2" /> Tizimga Kirish
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Hisobingiz yo'qmi?{" "}
              <Link
                to="/register"
                className="text-indigo-600 font-medium hover:underline"
              >
                Ro'yxatdan o'tish
              </Link>
            </p>
          </div>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default Login;
