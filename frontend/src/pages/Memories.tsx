import React, { useEffect } from 'react';
import img1 from '../assets/1.jpg';
import img2 from '../assets/2.jpg';
import img3 from '../assets/3.jpg';
import { useNavigate } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';


const Memories: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Our Beautiful Memories 📸";
  }, []);
  // Use local images from assets folder in order
  const memories = [
    {
      id: 1,
      type: 'image',
      src: img1,
      caption: 'Our amazing adventures together! 🌟',
      alt: 'Best friends having fun'
    },
    {
      id: 2,
      type: 'image',
      src: img2,
      caption: 'All those happy moments! 🎂',
      alt: 'Birthday celebration memories'
    },
    {
      id: 3,
      type: 'image',
      src: img3,
      caption: 'Our unforgettable trips and journeys! ✈️',
      alt: 'Travel memories together'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-purple-100 relative overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-poppins text-4xl md:text-6xl font-bold text-pink-800 mb-4">
              Our Beautiful Memories 📸
            </h1>
            <p className="font-quicksand text-lg md:text-xl text-pink-700 max-w-3xl mx-auto">
              Every moment we've shared is a treasure. Here are some of our most precious memories together! 💖
            </p>
          </div>

          {/* Memories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {memories.map((memory, index) => (
              <div
                key={memory.id}
                className="group relative bg-white/20 backdrop-blur-lg rounded-3xl p-4 shadow-2xl hover:shadow-3xl transform hover:scale-105 hover:-rotate-1 transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={memory.src}
                    alt={memory.alt}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent group-hover:from-pink-400/30 transition-all duration-300" />
                  
                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-2xl ring-4 ring-pink-400/0 group-hover:ring-pink-400/50 transition-all duration-300" />
                </div>
                
                <p className="font-quicksand text-center text-pink-800 font-medium group-hover:text-pink-600 transition-colors duration-300">
                  {memory.caption}
                </p>

                {/* Floating hearts on hover */}
                <div className="absolute -top-2 -right-2 text-2xl opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-300">
                  💖
                </div>
              </div>
            ))}
          </div>

          {/* Special Message */}
          <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 text-center mb-8 shadow-2xl">
            <h3 className="font-poppins text-2xl md:text-3xl font-bold text-pink-800 mb-4">
              More Memories Coming Soon! ✨
            </h3>
            <p className="font-quicksand text-lg text-pink-700">
              We've shared so many beautiful moments, and I can't wait to create even more amazing memories with you on your special day! 🎉
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/countdown')}
              className="bg-gradient-to-r from-pink-300 to-pink-400 hover:from-pink-400 hover:to-pink-500 text-white font-poppins font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              ← Back to Countdown
            </button>
            <button
              onClick={() => navigate('/wish')}
              className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-poppins font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Next: My Wish →
            </button>
          </div>
        </div>

        {/* Floating photo elements */}
        <div className="absolute top-20 left-10 text-3xl animate-pulse">📷</div>
        <div className="absolute top-40 right-20 text-2xl animate-bounce">🌈</div>
        <div className="absolute bottom-40 left-20 text-3xl animate-pulse">💫</div>
        <div className="absolute bottom-20 right-10 text-2xl animate-bounce">🎨</div>
      </div>

  {/* Add global styles in index.css or use a <style> tag without jsx prop if needed */}
    </div>
  );
};

export default Memories;
