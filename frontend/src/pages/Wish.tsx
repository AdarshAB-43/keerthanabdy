import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';

const Wish: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "A Special Wish for Elna 💌";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-purple-100 relative overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-poppins text-4xl md:text-6xl font-bold text-pink-800 mb-4 animate-fade-in">
              A Special Wish for You 💌
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mx-auto animate-slide-in"></div>
          </div>

          {/* Main Wish Content */}
          <div className="bg-gradient-to-br from-white/30 to-pink-50/30 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-8 shadow-lg animate-scale-in">
            <div className="text-6xl mb-6 animate-bounce">💖</div>
            
            <blockquote className="font-quicksand text-xl md:text-2xl text-pink-800 leading-relaxed mb-8 italic">
              "You make ordinary days sparkle. Here's to more laughs, long talks, and memories—happy birthday!"
            </blockquote>
            
            <div className="flex items-center justify-center gap-4 text-pink-700">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-pink-300"></div>
              <p className="font-poppins text-lg md:text-xl font-semibold">
                — Keerthana, your best friend 💖
              </p>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-pink-300"></div>
            </div>
          </div>

          {/* Additional Message */}
          <div className="mb-8 animate-fade-in-up">
            <p className="font-quicksand text-lg text-pink-700 mb-6 max-w-2xl mx-auto">
              Dear Elna, you bring so much joy and light into everyone's life. Your friendship means the world to me, and I can't wait to celebrate your special day! 🌟
            </p>
            <div className="flex justify-center gap-4 text-3xl">
              <span className="animate-pulse">✨</span>
              <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>🎂</span>
              <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>🎉</span>
              <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>🌈</span>
              <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>💫</span>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => navigate('/surprise')}
            className="group bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-poppins font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 animate-glow"
          >
            <span className="flex items-center gap-2">
              Open Surprise
              <span className="text-xl group-hover:animate-spin">🎁</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </span>
          </button>
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-16 left-16 text-4xl animate-float-1">💝</div>
        <div className="absolute top-32 right-20 text-3xl animate-float-2">🌸</div>
        <div className="absolute bottom-32 left-20 text-4xl animate-float-3">🦄</div>
        <div className="absolute bottom-16 right-16 text-3xl animate-float-1">🎀</div>
        <div className="absolute top-1/2 left-8 text-2xl animate-float-2">💐</div>
        <div className="absolute top-1/2 right-8 text-2xl animate-float-3">🌟</div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in {
          from { width: 0; }
          to { width: 6rem; }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(219, 39, 119, 0.5); }
          50% { box-shadow: 0 0 30px rgba(219, 39, 119, 0.8); }
        }
        @keyframes float-1 {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(5deg); }
          66% { transform: translateY(10px) rotate(-3deg); }
        }
        @keyframes float-2 {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(15px) rotate(-5deg); }
          66% { transform: translateY(-10px) rotate(3deg); }
        }
        @keyframes float-3 {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(3deg); }
          66% { transform: translateY(20px) rotate(-5deg); }
        }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-slide-in { animation: slide-in 1.5s ease-out 0.5s both; }
        .animate-scale-in { animation: scale-in 0.8s ease-out 0.3s both; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out 0.6s both; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-float-1 { animation: float-1 6s ease-in-out infinite; }
        .animate-float-2 { animation: float-2 8s ease-in-out infinite; }
        .animate-float-3 { animation: float-3 7s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Wish;