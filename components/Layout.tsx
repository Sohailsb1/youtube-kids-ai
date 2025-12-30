
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-sky-50">
      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-yellow-200 rounded-full blur-3xl opacity-50 floating" style={{ animationDelay: '0s' }}></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-50 floating" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-purple-200 rounded-full blur-3xl opacity-50 floating" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-40 right-1/4 w-20 h-20 bg-green-200 rounded-full blur-3xl opacity-50 floating" style={{ animationDelay: '0.5s' }}></div>
      
      {/* Tiny stars/shapes floating around */}
      <div className="absolute top-[15%] left-[5%] text-2xl opacity-30">⭐</div>
      <div className="absolute top-[80%] left-[85%] text-2xl opacity-30">🎈</div>
      <div className="absolute top-[40%] left-[90%] text-2xl opacity-30">☁️</div>
      <div className="absolute top-[70%] left-[10%] text-2xl opacity-30">🎵</div>
      <div className="absolute top-[10%] left-[80%] text-2xl opacity-30">🌈</div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {children}
      </div>
    </div>
  );
};
