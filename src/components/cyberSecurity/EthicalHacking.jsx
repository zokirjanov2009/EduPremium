import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FaArrowLeftLong } from "react-icons/fa6";

const EthicalHacking = () => {
  const navigate = useNavigate();
  const playerRef = useRef(null);

  const videos = [
    { id: 1, title: "Kirish", duration: 1731, url: "K9e9L1NTVu8" },
    { id: 2, title: "Hacking laboratoriyasini qanday qurish mumkin", duration: 1329, url: "6krIpGPrW_M" },
    { id: 3, title: "Kali Linux: Ethical Hacking kursi", duration: 1632, url: "2-EbmZf6NNg" },
    {
      id: 4,
      title: "Kompyuter tarmoqlari || Tarmoq va Internet",
      duration: 1996,
      url: "FvTYxzY4ktY",
    },
    { id: 5, title: "Iz va razvedka", duration: 1608, url: "o-8u64tcerU" },
    { id: 6, title: "Tarmoqni skanerlash || 1-qism", duration: 3772, url: "QtXMHTLwOfo" },
    { id: 7, title: "Tarmoqni skanerlash || 2-qism", duration: 2060, url: "Y2iK8XMrr-4" },
    { id: 8, title: "Ro'yxatga olish to'liq kursi", duration: 948, url: "6CAFvQaSmUw" },
    { id: 9, title: "Zaifliklarni tahlil qilish bo'yicha qo'llanma", duration: 2111, url: "tf6eM0kvs_A" },
    { id: 10, title: "Veb-ilovaning zaiflik tahlili", duration: 1626, url: "MrwkMskvHak" },
  ];

  const totalDuration = videos.reduce((sum, v) => sum + v.duration, 0);
  const totalHours = Math.floor(totalDuration / 3600);
  const totalMinutes = Math.floor((totalDuration % 3600) / 60);

  const [completedVideos, setCompletedVideos] = useState(() => {
    return JSON.parse(localStorage.getItem("completedEH")) || [];
  });
  const [activeVideo, setActiveVideo] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("activeEH"));
    return saved || videos[0];
  });
  const [currentIndex, setCurrentIndex] = useState(() => {
    const savedIndex = localStorage.getItem("ehIndex");
    return savedIndex ? parseInt(savedIndex, 10) : 0;
  });

  const [coins, setCoins] = useState(() => {
    return JSON.parse(localStorage.getItem("coins")) || 0;
  });

  const [rewardClaimed, setRewardClaimed] = useState(() => {
    return JSON.parse(localStorage.getItem("ehReward")) || false;
  });

  useEffect(() => {
    localStorage.removeItem("completedEH", JSON.stringify(completedVideos));
  }, [completedVideos]);

  useEffect(() => {
    localStorage.removeItem("activeEH", JSON.stringify(activeVideo));
    localStorage.removeItem("ehIndex", currentIndex);
  }, [activeVideo, currentIndex]);

  useEffect(() => {
    localStorage.removeItem("coins", JSON.stringify(coins));
  }, [coins]);

  useEffect(() => {
    localStorage.removeItem("ehReward", JSON.stringify(rewardClaimed));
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
    setCoins((prev) => prev + 100);
    setRewardClaimed(true);
    alert(
      "🎉 Tabriklaymiz! Siz Ethical Hacking kursini tugatib 100 ta coin oldingiz!"
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-100 px-6 md:px-20 py-16">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <button
          onClick={() => navigate("/courses/cybersecurity")}
          className="gap-3 cursor-pointer flex items-center text-purple-600 hover:text-purple-800 mb-6 transition-colors"
        >
          <FaArrowLeftLong /> Orqaga
        </button>
        <h1 className="text-4xl md:text-5xl font-extrabold text-purple-600 mb-4">
          Ethical Hacking Video Darslari
        </h1>
        <p className="text-lg text-gray-700">
          {videos.length} ta qismli xavfsizlik bo'yicha qo'llanma
        </p>
        <p className="text-md text-purple-700 font-semibold mt-2">
          🎯 Hamma videolarni ko'rib 100 ta coin ga ega bo'ling!
        </p>
      </motion.header>

      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-12 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Kurs davomiyligi
          </h2>
          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
            {totalHours > 0 && `${totalHours} soat`} {totalMinutes} daqiqa
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-purple-500 h-4 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-gray-600 mt-2">
          Siz kursning {progress}% ni tamomladingiz
        </p>
        <p className="text-gray-800 mt-2 font-medium">💰 Sizda: {coins} coin</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 max-w-4xl mx-auto p-5 mb-10">
        <div id="player" className="w-full rounded-xl aspect-video"></div>
        <h3 className="text-lg font-semibold mt-3">{activeVideo.title}</h3>
        {completedVideos.includes(currentIndex) &&
          currentIndex < videos.length - 1 && (
            <button
              onClick={handleNextVideo}
              className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
            >
              Keyingi videoga o'tish ⏭️
            </button>
          )}
      </div>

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
                className="flex items-center gap-2 text-lg font-semibold text-gray-800 group-hover:text-purple-600 transition-colors cursor-pointer"
                onClick={() => {
                  if (isUnlocked) {
                    setActiveVideo(video);
                    setCurrentIndex(i);
                  }
                }}
              >
                {video.id}. {video.title}
                {completedVideos.includes(i) && (
                  <IoMdCheckmarkCircleOutline className="text-purple-500 text-xl" />
                )}
              </h3>
            </motion.div>
          );
        })}
      </div>

      {progress === 100 && !rewardClaimed && (
        <div className="text-center mt-10">
          <button
            onClick={handleClaimReward}
            className="px-6 py-3 bg-purple-600 text-white rounded-xl shadow hover:bg-purple-700 transition"
          >
            🎁 100 ta coinni olish
          </button>
        </div>
      )}

      {progress === 100 && rewardClaimed && (
        <p className="text-center text-purple-700 font-semibold mt-6">
          ✅ Siz allaqachon 100 ta coin oldingiz!
        </p>
      )}
    </div>
  );
};

export default EthicalHacking;
