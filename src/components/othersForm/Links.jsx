import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Youtube, Twitter, Linkedin } from "lucide-react";

const Links = () => {
  const resourceCategories = [
    {
      title: "Dasturlash Resurslari",
      links: [
        {
          name: "MDN Web Docs",
          url: "https://developer.mozilla.org",
          icon: <ExternalLink className="h-4 w-4" />,
          description: "Web texnologiyalari haqida to'liq hujjatlar",
        },
        {
          name: "freeCodeCamp",
          url: "https://www.freecodecamp.org",
          icon: <ExternalLink className="h-4 w-4" />,
          description: "Bepul dasturlash kurslari",
        },
        {
          name: "Codecademy",
          url: "https://www.codecademy.com",
          icon: <ExternalLink className="h-4 w-4" />,
          description: "Interaktiv kod yozish platformasi",
        },
      ],
    },
    {
      title: "Video Darslar",
      links: [
        {
          name: "YouTube - Traversy Media",
          url: "https://www.youtube.com/c/TraversyMedia",
          icon: <Youtube className="h-4 w-4 text-red-600" />,
          description: "Web dasturlash bo'yicha bepul darslar",
        },
        {
          name: "YouTube - FreeCodeCamp",
          url: "https://www.youtube.com/c/Freecodecamp",
          icon: <Youtube className="h-4 w-4 text-red-600" />,
          description: "Bepul dasturlash video kurslari",
        },
        {
          name: "YouTube - The Net Ninja",
          url: "https://www.youtube.com/c/TheNetNinja",
          icon: <Youtube className="h-4 w-4 text-red-600" />,
          description: "Modern texnologiyalar bo'yicha darslar",
        },
      ],
    },
    {
      title: "Ijtimoiy Tarmoqlar",
      links: [
        {
          name: "GitHub",
          url: "https://github.com",
          icon: <Github className="h-4 w-4" />,
          description: "Dunyo kod saqlash platformasi",
        },
        {
          name: "Stack Overflow",
          url: "https://stackoverflow.com",
          icon: <ExternalLink className="h-4 w-4" />,
          description: "Dasturchilar savol-javob platformasi",
        },
        {
          name: "LinkedIn Learning",
          url: "https://www.linkedin.com/learning",
          icon: <Linkedin className="h-4 w-4 text-blue-600" />,
          description: "Professional ko'nikmalarni o'rganish",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Foydali Havolalar
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Dasturlash va ta'lim sohasidagi eng yaxshi onlayn resurslar
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {resourceCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.2 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {category.title}
              </h2>
              <div className="space-y-4">
                {category.links.map((link, linkIndex) => (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      delay: categoryIndex * 0.2 + linkIndex * 0.1,
                    }}
                    className="block p-4 rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">{link.icon}</div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {link.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {link.description}
                        </p>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Links;
