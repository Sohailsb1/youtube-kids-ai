
import React, { useState, useEffect } from 'react';

export const LoadingOverlay: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);
  const messages = [
    "Mixing colors... 🎨",
    "Flooby is thinking... 💭",
    "Adding some sparkles... ✨",
    "Waving the magic wand... 🪄",
    "Checking with the stars... ⭐",
    "Almost done! 🌈"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="absolute inset-0 z-50 bg-white/80 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center p-8 text-center">
      <div className="w-24 h-24 mb-6 relative">
        <div className="absolute inset-0 border-8 border-sky-100 rounded-full"></div>
        <div className="absolute inset-0 border-8 border-sky-400 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-4xl">🪄</div>
      </div>
      <p className="text-2xl font-bold text-sky-700 animate-pulse">
        {messages[msgIndex]}
      </p>
    </div>
  );
};
