
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8">
      <h1 className="bubbly-text text-6xl md:text-7xl mb-2 flex justify-center items-center gap-2">
        <span className="text-pink-500 transform -rotate-6">F</span>
        <span className="text-yellow-400 transform rotate-3">L</span>
        <span className="text-sky-400 transform -rotate-3">O</span>
        <span className="text-purple-400 transform rotate-6">O</span>
        <span className="text-green-400 transform -rotate-2">B</span>
        <span className="text-orange-400 transform rotate-12">Y</span>
        <span className="text-pink-400 transform -rotate-3">D</span>
        <span className="text-yellow-500 transform rotate-6">O</span>
        <span className="text-sky-500 transform -rotate-12">O</span>
      </h1>
      <p className="text-sky-700 font-semibold text-xl md:text-2xl mt-4">
        Magical Image Maker! ✨
      </p>
      
      <div className="flex justify-center mt-6">
        <div className="bg-white p-4 rounded-3xl shadow-lg border-4 border-sky-200 flex items-center gap-4 max-w-sm">
          <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center overflow-hidden">
             <img src="https://picsum.photos/id/237/100/100" alt="Mascot" className="w-full h-full object-cover" />
          </div>
          <div className="text-left">
            <p className="font-bold text-sky-800">Hi! I'm Flooby!</p>
            <p className="text-sm text-sky-600">Let's make some magic with your photos!</p>
          </div>
        </div>
      </div>
    </header>
  );
};
