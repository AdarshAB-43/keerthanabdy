import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateTimeLeft } from '../utils/countdown';
import ProgressRing from '../components/ProgressRing';
import ParticleBackground from '../components/ParticleBackground';
import confetti from 'canvas-confetti';

const Countdown: React.FC = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(() => {
    const targetDate = new Date('2025-09-11T00:00:00+05:30'); // IST timezone
    return calculateTimeLeft(targetDate);
  });

  useEffect(() => {
    document.title = "Countdown to Elna's Birthday! ⏰";
    
    const timer = setInterval(() => {
      const targetDate = new Date('2025-10-07 T00:00:00+05:30');
      const newTimeLeft = calculateTimeLeft(targetDate);
      setTimeLeft(newTimeLeft);
      
      if (newTimeLeft.isComplete) {
        // Trigger confetti when countdown ends
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493']
        });
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-purple-100 relative overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl max-w-4xl mx-auto">
          {timeLeft.isComplete ? (
            <div className="animate-bounce">
              <h1 className="font-poppins text-4xl md:text-6xl font-bold text-pink-800 mb-6">
                It's your day! 💖
              </h1>
              <p className="font-quicksand text-xl text-pink-700 mb-8">
                Happy Birthday Elna! 🎉✨
              </p>
            </div>
          ) : (
            <>
              <h1 className="font-poppins text-3xl md:text-5xl font-bold text-pink-800 mb-8">
                Countdown to Your Special Day! 🎂
              </h1>
              
              {/* Progress Ring */}
              <div className="mb-8 flex justify-center">
                <ProgressRing percentage={timeLeft.percentage} size={250} />
              </div>

              {/* Countdown Display */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-8">
                {[
                  { label: 'Days', value: timeLeft.days },
                  { label: 'Hours', value: timeLeft.hours },
                  { label: 'Minutes', value: timeLeft.minutes },
                  { label: 'Seconds', value: timeLeft.seconds }
                ].map((item, index) => (
                  <div key={item.label} className="bg-gradient-to-br from-pink-300/30 to-pink-200/30 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                    <div className="font-poppins text-3xl md:text-4xl font-bold text-pink-800 mb-2">
                      {formatNumber(item.value)}
                    </div>
                    <div className="font-quicksand text-sm md:text-base text-pink-600 uppercase tracking-wider">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <p className="font-quicksand text-lg text-pink-700 mb-8 max-w-2xl">
                September 11, 2025 - The most awaited day is coming! Every second brings us closer to your special celebration! 🌟
              </p>
            </>
          )}

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-pink-300 to-pink-400 hover:from-pink-400 hover:to-pink-500 text-white font-poppins font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              ← Back
            </button>
            <button
              onClick={() => navigate('/memories')}
              className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-poppins font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Next: Memories →
            </button>
          </div>
        </div>

        {/* Floating countdown elements */}
        <div className="absolute top-10 left-10 text-2xl animate-pulse">⏰</div>
        <div className="absolute top-20 right-10 text-3xl animate-bounce">🎈</div>
        <div className="absolute bottom-20 left-20 text-2xl animate-pulse">⭐</div>
        <div className="absolute bottom-10 right-20 text-3xl animate-bounce">🎀</div>
      </div>
    </div>
  );
};

export default Countdown;