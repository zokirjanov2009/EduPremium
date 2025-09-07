import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FaArrowLeftLong } from "react-icons/fa6";

const VueJS = () => {
  const navigate = useNavigate();
  const playerRef = useRef(null);

  // 🎥 Vue.js darsliklari
  const videos = [
    { id: 1, title: "Kurs haqida", duration: 530, url: "QKN4oze7ZMY" },
    {
      id: 2,
      title: "Vue App fayl yaratish",
      duration: 474,
      url: "h7OEI8ewsik",
    },
    {
      id: 3,
      title: "Malumotlarni dinamik tarzda uzatish.",
      duration: 335,
      url: "SkokAQC0uWk",
    },
    {
      id: 4,
      title: "Vue.js da click event haqida",
      duration: 714,
      url: "10hsHmMbnpI",
    },
    {
      id: 5,
      title: "Conditional Rendering",
      duration: 654,
      url: "Zm6ut5IQhqc",
    },
    {
      id: 6,
      title: "Mouse Event lar bilan ishlash",
      duration: 872,
      url: "iqV6P-fv4O4",
    },
    {
      id: 7,
      title: "Cv-for bilan tanishib chiqamiz",
      duration: 473,
      url: "XEZAA8ajy_4",
    },
    {
      id: 8,
      title: "Vue.js vs Javascript",
      duration: 694,
      url: "zJmnrpqZcPo",
    },
    {
      id: 9,
      title: "Vue.js Todo List yasashni o'rganamiz",
      duration: 1036,
      url: "ChX9vwAEe6k",
    },
    {
      id: 10,
      title: "Attribute && Binding haqida ma'lumot.",
      duration: 811,
      url: "sVLNGn6XIos",
    },
  ];

  const totalDuration = videos.reduce((sum, v) => sum + v.duration, 0);
  const totalHours = Math.floor(totalDuration / 3600);
  const totalMinutes = Math.floor((totalDuration % 3600) / 60);

  const [completedVideos, setCompletedVideos] = useState(() => {
    return JSON.parse(localStorage.getItem("completedVue")) || [];
  });
  const [activeVideo, setActiveVideo] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("activeVue"));
    return saved || videos[0];
  });
  const [currentIndex, setCurrentIndex] = useState(() => {
    const savedIndex = localStorage.getItem("vueIndex");
    return savedIndex ? parseInt(savedIndex, 10) : 0;
  });

  const [coins, setCoins] = useState(() => {
    return JSON.parse(localStorage.getItem("coins")) || 0;
  });

  const [rewardClaimed, setRewardClaimed] = useState(() => {
    return JSON.parse(localStorage.getItem("vueReward")) || false;
  });

  useEffect(() => {
    localStorage.setItem("completedVue", JSON.stringify(completedVideos));
  }, [completedVideos]);

  useEffect(() => {
    localStorage.setItem("activeVue", JSON.stringify(activeVideo));
    localStorage.setItem("vueIndex", currentIndex);
  }, [activeVideo, currentIndex]);

  useEffect(() => {
    localStorage.setItem("coins", JSON.stringify(coins));
  }, [coins]);

  useEffect(() => {
    localStorage.setItem("vueReward", JSON.stringify(rewardClaimed));
  }, [rewardClaimed]);

  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      window.onYouTubeIframeAPIReady = loadPlayer;
      document.body.appendChild(tag);
    } else {
      loadPlayer();
    }
  }, [activeVideo]);

  const loadPlayer = () => {
    if (playerRef.current) {
      playerRef.current.destroy();
    }
    playerRef.current = new window.YT.Player("player", {
      videoId: activeVideo.url,
      events: { onStateChange: onPlayerStateChange },
    });
  };

  const onPlayerStateChange = (event) => {
    if (event.data === window.YT.PlayerState.ENDED) {
      handleVideoEnd(currentIndex);
    }
  };

  const handleVideoEnd = (index) => {
    if (!completedVideos.includes(index)) {
      setCompletedVideos((prev) => [...prev, index]);
    }
  };

  const handleNextVideo = () => {
    if (currentIndex < videos.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setActiveVideo(videos[nextIndex]);
    }
  };

  const progress = Math.round((completedVideos.length / videos.length) * 100);

  const handleClaimReward = () => {
    setCoins((prev) => prev + 50);
    setRewardClaimed(true);
    alert("🎉 Tabriklaymiz! Siz Vue kursini tugatib 50 ta coin oldingiz!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 px-6 md:px-20 py-16">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <button
          onClick={() => navigate("/courses/frontend")}
          className="gap-3 cursor-pointer flex items-center text-emerald-600 hover:text-emerald-800 mb-6 transition-colors"
        >
          <FaArrowLeftLong /> Orqaga
        </button>
        <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-600 mb-4">
          Vue.js Video Darslari
        </h1>
        <p className="text-lg text-gray-700">
          {videos.length} ta qismli Vue.js bo‘yicha to‘liq qo‘llanma
        </p>
        <p className="text-md text-green-700 font-semibold mt-2">
          🎯 Hamma videolarni ko‘rib 50 ta coin ga ega bo‘ling!
        </p>
      </motion.header>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-12 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Kurs davomiyligi
          </h2>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
            {totalHours > 0 && `${totalHours} soat`} {totalMinutes} daqiqa
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-emerald-500 h-4 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-gray-600 mt-2">
          Siz kursning {progress}% ni tamomladingiz
        </p>
        <p className="text-gray-800 mt-2 font-medium">💰 Sizda: {coins} coin</p>
      </div>

      {/* Active video */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 max-w-4xl mx-auto p-5 mb-10">
        <div id="player" className="w-full rounded-xl aspect-video"></div>
        <h3 className="text-lg font-semibold mt-3">{activeVideo.title}</h3>
        {completedVideos.includes(currentIndex) &&
          currentIndex < videos.length - 1 && (
            <button
              onClick={handleNextVideo}
              className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700 transition"
            >
              Keyingi videoga o‘tish ⏭️
            </button>
          )}
      </div>

      {/* Video ro‘yxati */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {videos.map((video, i) => {
          const isUnlocked = i <= currentIndex || completedVideos.includes(i);
          return (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-white rounded-2xl p-5 shadow-lg border border-gray-100 group relative ${
                !isUnlocked ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              <h3
                className="flex items-center gap-2 text-lg font-semibold text-gray-800 group-hover:text-emerald-600 transition-colors cursor-pointer"
                onClick={() => {
                  if (isUnlocked) {
                    setActiveVideo(video);
                    setCurrentIndex(i);
                  }
                }}
              >
                {video.id}. {video.title}
                {completedVideos.includes(i) && (
                  <IoMdCheckmarkCircleOutline className="text-emerald-500 text-xl" />
                )}
              </h3>
            </motion.div>
          );
        })}
      </div>

      {/* 🎁 Reward button */}
      {progress === 100 && !rewardClaimed && (
        <div className="text-center mt-10">
          <button
            onClick={handleClaimReward}
            className="px-6 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
          >
            🎁 50 ta coinni olish
          </button>
        </div>
      )}

      {progress === 100 && rewardClaimed && (
        <p className="text-center text-green-700 font-semibold mt-6">
          ✅ Siz allaqachon 50 ta coin oldingiz!
        </p>
      )}
    </div>
  );
};

export default VueJS;
