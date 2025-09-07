import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FaArrowLeftLong } from "react-icons/fa6";

const Css = () => {
  const navigate = useNavigate();
  const playerRef = useRef(null);

  // 🎥 CSS kurs videolari
  const videos = [
    { id: 1, title: "Kirish", duration: 537, url: "KPPhQ0F-SDY" },
    { id: 2, title: "Kurs Loyihasi", duration: 462, url: "U7Mq0paFXlA" },
    {
      id: 3,
      title: "HTML hujjat va CSS. Loyiha strukturasi",
      duration: 581,
      url: "0nz5wXX_ppw",
    },
    {
      id: 4,
      title: "Selectors (Tanlab oluvchilar)",
      duration: 629,
      url: "0UsPKt4gU9I",
    },
    { id: 5, title: "Comments (Izohlar)", duration: 393, url: "qxQhz9RW3YE" },
    {
      id: 6,
      title: "Specificity (O'ziga xoslik)",
      duration: 833,
      url: "7k4QXZ0fbc0",
    },
    {
      id: 7,
      title: "Inheritance (Meros olish)",
      duration: 575,
      url: "Q2hfLLQhjsc",
    },
    {
      id: 8,
      title: "Combinators (Kombinatorlar)",
      duration: 1328,
      url: "p_IuBg43k6k",
    },
    {
      id: 9,
      title: "'Class' lar va qo'shma (combined) selektorlar",
      duration: 645,
      url: "uvefHirWsG4",
    },
    {
      id: 10,
      title: "Class yoki ID. '!important' haqida",
      duration: 436,
      url: "OymOhpWz0hU",
    },
  ];

  const totalDuration = videos.reduce((sum, v) => sum + v.duration, 0);
  const totalHours = Math.floor(totalDuration / 3600);
  const totalMinutes = Math.floor((totalDuration % 3600) / 60);

  const [completedVideos, setCompletedVideos] = useState(() => {
    return JSON.parse(localStorage.getItem("completedCss")) || [];
  });
  const [activeVideo, setActiveVideo] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("activeCss"));
    return saved || videos[0];
  });
  const [currentIndex, setCurrentIndex] = useState(() => {
    const savedIndex = localStorage.getItem("cssIndex");
    return savedIndex ? parseInt(savedIndex, 10) : 0;
  });

  const [coins, setCoins] = useState(() => {
    return JSON.parse(localStorage.getItem("coins")) || 0;
  });

  const [rewardClaimed, setRewardClaimed] = useState(() => {
    return JSON.parse(localStorage.getItem("cssReward")) || false;
  });

  useEffect(() => {
    localStorage.setItem("completedCss", JSON.stringify(completedVideos));
  }, [completedVideos]);

  useEffect(() => {
    localStorage.setItem("activeCss", JSON.stringify(activeVideo));
    localStorage.setItem("cssIndex", currentIndex);
  }, [activeVideo, currentIndex]);

  useEffect(() => {
    localStorage.setItem("coins", JSON.stringify(coins));
  }, [coins]);

  useEffect(() => {
    localStorage.setItem("cssReward", JSON.stringify(rewardClaimed));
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

  // ✅ Progress har bir videoga 10% qilib bo‘linadi
  const progress = Math.round(completedVideos.length * (100 / videos.length));

  const handleClaimReward = () => {
    setCoins((prev) => prev + 50);
    setRewardClaimed(true);
    alert("🎉 Tabriklaymiz! Siz CSS kursini tugatib 50 ta coin oldingiz!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 px-6 md:px-20 py-16">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <button
          onClick={() => navigate("/courses/frontend")}
          className="gap-3 cursor-pointer flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          <FaArrowLeftLong /> Orqaga
        </button>
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-4">
          CSS Video Darslari
        </h1>
        <p className="text-lg text-gray-700">
          {videos.length} ta qismli CSS bo‘yicha to‘liq qo‘llanma
        </p>
        <p className="text-md text-blue-700 font-semibold mt-2">
          🎯 Hamma videolarni ko‘rib 50 ta coin ga ega bo‘ling!
        </p>
      </motion.header>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-12 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Kurs davomiyligi
          </h2>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            {totalHours > 0 && `${totalHours} soat`} {totalMinutes} daqiqa
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-blue-500 h-4 rounded-full"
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
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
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
                className="flex items-center gap-2 text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors cursor-pointer"
                onClick={() => {
                  if (isUnlocked) {
                    setActiveVideo(video);
                    setCurrentIndex(i);
                  }
                }}
              >
                {video.id}. {video.title}
                {completedVideos.includes(i) && (
                  <IoMdCheckmarkCircleOutline className="text-blue-500 text-xl" />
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
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
          >
            🎁 50 ta coinni olish
          </button>
        </div>
      )}

      {progress === 100 && rewardClaimed && (
        <p className="text-center text-blue-700 font-semibold mt-6">
          ✅ Siz allaqachon 50 ta coin oldingiz!
        </p>
      )}
    </div>
  );
};

export default Css;
