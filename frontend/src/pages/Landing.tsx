import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Happy Birthday Elna! 🎉";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-purple-100 relative overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        {/* Hero Section */}
        <div className="mb-8 animate-bounce">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-pink-300 to-pink-200 rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-6xl">🧸</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="font-poppins text-4xl md:text-6xl font-bold text-pink-800 mb-4 animate-fade-in">
          Happy Birthday
        </h1>
        <h2 className="font-poppins text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-8 animate-bounce-slow">
          Elna! ✨
        </h2>

        {/* Subtitle */}
        <p className="font-quicksand text-lg md:text-xl text-pink-700 mb-12 max-w-2xl animate-slide-up">
          Get ready for the most amazing celebration! Your special day is coming and we're counting every moment! 💖
        </p>

        {/* CTA Button */}
        <button
          onClick={() => navigate('/countdown')}
          className="group bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-poppins font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-pulse-soft"
        >
          <span className="flex items-center gap-2">
            Start the Journey
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </span>
        </button>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 text-4xl animate-float-1">🌟</div>
        <div className="absolute top-40 right-20 text-3xl animate-float-2">💖</div>
        <div className="absolute bottom-20 left-40 text-3xl animate-float-3">🦋</div>
        <div className="absolute bottom-40 right-40 text-4xl animate-float-1">✨</div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse-soft {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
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
        .animate-slide-up { animation: slide-up 1s ease-out 0.3s both; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        .animate-pulse-soft { animation: pulse-soft 3s ease-in-out infinite; }
        .animate-float-1 { animation: float-1 6s ease-in-out infinite; }
        .animate-float-2 { animation: float-2 8s ease-in-out infinite; }
        .animate-float-3 { animation: float-3 7s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Landing;