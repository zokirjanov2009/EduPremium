import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: "Biz haqimizda", href: "/about" },
      { name: "Hamkorlar", href: "/partners" },
      { name: "Bog'lanish", href: "/contact" },
    ],
    resources: [
      { name: "Kurslar", href: "/courses" },
      { name: "Mentorlar", href: "/mentors" },
      { name: "Havolalar", href: "/links" },
    ],
  };

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: "#" },
    { icon: <Twitter className="h-5 w-5" />, href: "#" },
    { icon: <Instagram className="h-5 w-5" />, href: "#" },
    { icon: <Linkedin className="h-5 w-5" />, href: "#" },
    { icon: <Youtube className="h-5 w-5" />, href: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <BookOpen className="h-8 w-8 text-indigo-400" />
              <span className="ml-2 text-xl font-bold">EduPremium</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              EduPremium - bu sanoq sohasidagi eng yaxshi kurslar platformasi.
              Biz bilan zamonaviy kasblarni o'rganing va kareringizni
              yuksaltiring.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ y: -2 }}
                  className="bg-gray-800 p-2 rounded-full hover:bg-indigo-600 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Kompaniya</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Resurslar</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Ma'lumotlar</h3>
            <div className="flex items-center">
              <Mail className="h-5 w-5 mr-2 text-indigo-400" />
              <span>info@edupremium.uz</span>
            </div>
            <div className="flex items-center">
              <Phone className="h-5 w-5 mr-2 text-indigo-400" />
              <span>+998 90 123 45 67</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-indigo-400" />
              <span>Toshkent shahar, Yunusobod tumani</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="w-100 md:grid-cols-2 gap-8">
            <div className="md:text-right">
              <p className="text-gray-400">
                © 2023 EduPremium. Barcha huquqlar himoyalangan.
              </p>
              <div className="mt-2 space-x-6">
                <a href="/policy" className="text-gray-400 hover:text-white">
                  Maxfiylik siyosati
                </a>
                <a href="/terms" className="text-gray-400 hover:text-white">
                  Foydalanish shartlari
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
