
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with Cinematic Zoom Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/assets/hero-bg.jpg"
          alt="Nature Background"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-7xl font-black text-white mb-6 leading-tight drop-shadow-lg">
          לגלות את ישראל <br /> דרך הרגליים והלב
        </h1>
        <p className="text-lg md:text-2xl text-stone-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          דנה - מדריכת טיולים מוסמכת מהצפון.
          שירות צבאי ביחידה מובחרת, 20 שנות ניסיון בשטח, ואהבה אינסופית לארץ.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#planner"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-xl"
          >
            תכננו לי טיול עכשיו
          </a>
          <a
            href="#contact"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border-2 border-white/50 px-8 py-4 rounded-full text-lg font-bold transition-all"
          >
            דברו איתי
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};
