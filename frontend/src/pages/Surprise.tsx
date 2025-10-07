import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import ParticleBackground from '../components/ParticleBackground';
import song from '../assets/song.mp3';
const Surprise: React.FC = () => {
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasTriggeredEffects, setHasTriggeredEffects] = useState(false);

  useEffect(() => {
    document.title = "🎉 SURPRISE! Happy Birthday Elna! 🎉";
    
    if (!hasTriggeredEffects) {
      // Trigger confetti explosion
      const duration = 3000;
      const animationEnd = Date.now() + duration;

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }

        const particleCount = 50 * (timeLeft / duration);

        confetti({
          particleCount,
          startVelocity: 30,
          spread: 360,
          origin: {
            x: randomInRange(0.1, 0.3),
            y: Math.random() - 0.2,
          },
          colors: ['#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493', '#DA70D6'],
        });
        confetti({
          particleCount,
          startVelocity: 30,
          spread: 360,
          origin: {
            x: randomInRange(0.7, 0.9),
            y: Math.random() - 0.2,
          },
          colors: ['#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493', '#DA70D6'],
        });
      }, 250);

      setHasTriggeredEffects(true);
    }
  }, [hasTriggeredEffects]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const triggerMoreConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493', '#DA70D6'],
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-purple-100 relative overflow-hidden">
      <ParticleBackground />
      
{/*       {/* Background Music */}
      <audio
        ref={audioRef}
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/src/assets/song.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio> */}
    <audio
  ref={audioRef}
  loop
  onPlay={() => setIsPlaying(true)}
  onPause={() => setIsPlaying(false)}
>
  <source src={song} type="audio/mpeg" />
</audio>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        {/* Floating Balloons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float-up"
              style={{
                left: `${10 + i * 15}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + Math.random() * 2}s`,
              }}
            >
              <div className={`text-6xl ${i % 2 === 0 ? 'animate-sway-left' : 'animate-sway-right'}`}>
                {['🎈', '🎉', '🎊', '🎀', '🌟', '💖'][i]}
              </div>
            </div>
          ))}
        </div>

        {/* Floating Hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={`heart-${i}`}
              className="absolute animate-hearts-float"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${6 + Math.random() * 3}s`,
              }}
            >
              <div className="text-2xl md:text-3xl text-pink-400 opacity-70">💖</div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl max-w-4xl mx-auto animate-surprise-entrance">
          <div className="mb-8">
            <div className="text-8xl md:text-9xl mb-6 animate-bounce-big">🎉</div>
            <h1 className="font-poppins text-4xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 bg-clip-text text-transparent mb-4 animate-rainbow-text">
              Happy Birthday
            </h1>
            <h2 className="font-poppins text-5xl md:text-8xl font-extrabold text-pink-800 mb-6 animate-sparkle">
              Elna! 🎀💖✨
            </h2>
            <p className="font-quicksand text-xl md:text-2xl text-pink-700 mb-8 max-w-2xl mx-auto animate-fade-in-delayed">
              Your special day is here! May this year bring you endless joy, amazing adventures, and all the happiness you deserve! 🌟
            </p>
          </div>

          {/* Interactive Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={toggleMusic}
              className="group bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600 text-white font-poppins font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center gap-2">
                {isPlaying ? '⏸️ Pause Music' : '🎵 Play Birthday Song'}
                <span className={isPlaying ? 'animate-pulse' : ''}>🎶</span>
              </span>
            </button>
            
            <button
              onClick={triggerMoreConfetti}
              className="group bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-poppins font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center gap-2">
                More Confetti!
                <span className="group-hover:animate-spin">🎊</span>
              </span>
            </button>
          </div>

          {/* Special Birthday Message */}
          <div className="bg-gradient-to-br from-white/30 to-pink-50/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 mb-8 shadow-lg animate-glow-pulse">
            <p className="font-quicksand text-lg md:text-xl text-pink-800 leading-relaxed italic">
              "Another year of wonderful memories begins today! Thank you for being such an incredible friend, Elna. Here's to celebrating you today and always!" 💝
            </p>
            <div className="mt-4 text-pink-600 font-poppins font-semibold">
              — With lots of love, Keerthana 🤗
            </div>
          </div>

          {/* Back Button */}
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-pink-300 to-pink-400 hover:from-pink-400 hover:to-pink-500 text-white font-poppins font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Back to Start 🏠
          </button>
        </div>

        {/* Extra floating elements */}
        <div className="absolute top-10 left-10 text-4xl animate-spin-slow">🎪</div>
        <div className="absolute top-20 right-10 text-3xl animate-bounce">🎭</div>
        <div className="absolute bottom-20 left-20 text-4xl animate-pulse">🎨</div>
        <div className="absolute bottom-10 right-20 text-3xl animate-bounce">🎯</div>
      </div>

      <style jsx>{`
        @keyframes float-up {
          0% { transform: translateY(100vh) scale(0.8); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-20vh) scale(1.2); opacity: 0; }
        }
        @keyframes sway-left {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-10px); }
        }
        @keyframes sway-right {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
        @keyframes hearts-float {
          0% { transform: translateY(100vh) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-20vh) translateX(50px) rotate(180deg); opacity: 0; }
        }
        @keyframes bounce-big {
          0%, 20%, 53%, 80%, 100% { transform: translateY(0) scale(1); }
          40% { transform: translateY(-20px) scale(1.1); }
          43% { transform: translateY(-20px) scale(1.1); }
        }
        @keyframes rainbow-text {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes sparkle {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.05) rotate(1deg); }
          50% { transform: scale(1.02) rotate(0deg); }
          75% { transform: scale(1.05) rotate(-1deg); }
        }
        @keyframes surprise-entrance {
          0% { opacity: 0; transform: scale(0.3) rotate(-10deg); }
          50% { transform: scale(1.05) rotate(2deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes fade-in-delayed {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 192, 203, 0.5); }
          50% { box-shadow: 0 0 40px rgba(255, 192, 203, 0.8); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-float-up { animation: float-up infinite linear; }
        .animate-sway-left { animation: sway-left 2s ease-in-out infinite; }
        .animate-sway-right { animation: sway-right 2s ease-in-out infinite; }
        .animate-hearts-float { animation: hearts-float infinite linear; }
        .animate-bounce-big { animation: bounce-big 2s infinite; }
        .animate-rainbow-text { 
          animation: rainbow-text 3s ease-in-out infinite;
          background-size: 400% 400%;
        }
        .animate-sparkle { animation: sparkle 2s ease-in-out infinite; }
        .animate-surprise-entrance { animation: surprise-entrance 1.2s ease-out; }
        .animate-fade-in-delayed { animation: fade-in-delayed 1s ease-out 0.8s both; }
        .animate-glow-pulse { animation: glow-pulse 2s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
      `}</style>
    </div>
  );
};

export default Surprise;
