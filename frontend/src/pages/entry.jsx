import { useNavigate } from 'react-router-dom'
import React, { useState, useEffect } from 'react';



export default function CryptoCraftEntry() {
  const [stars, setStars] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate()

  useEffect(() => {
    setLoaded(true);
    // Generate random stars for background
    const newStars = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated background stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-teal-400 opacity-20 animate-pulse"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {/* Decorative gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000" />

      {/* Main content container */}
      <div className={`relative z-10 max-w-2xl w-full transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Logo container - LARGER IMAGE */}
        <div className="flex justify-center mb-12">
          <img src="/loader.gif" alt="CryptoCraft" className="w-96 h-96 md:w-[28rem] md:h-[28rem]" />
        </div>

        {/* Project name with glowing effect */}
        <h1 className="text-6xl md:text-7xl font-black text-center mb-6 relative">
          <span className="bg-gradient-to-r from-teal-400 via-amber-400 to-red-400 bg-clip-text text-transparent drop-shadow-2xl animate-gradient-x">
            CryptoCraft
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-amber-400 to-red-400 bg-clip-text text-transparent blur-xl opacity-30 -z-10">
            CryptoCraft
          </div>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-center text-slate-300 mb-4 font-light tracking-wide">
          Your Complete Cryptography Toolkit
        </p>

        {/* Feature tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['Encryption', 'Decryption', 'Steganography', 'Hash Functions', 'Digital Signatures'].map((feature, index) => (
  <span
    key={feature}
    onClick={() => feature === 'Steganography' && navigate('/steganography')}
    className={`px-4 py-2 bg-slate-800/80 backdrop-blur-sm border border-teal-500/30 rounded-full text-sm text-teal-300 hover:bg-teal-500/20 hover:border-teal-400 transition-all duration-300 shadow-lg ${
      feature === 'Steganography' ? 'cursor-pointer' : 'cursor-default'
    }`}
    style={{ animationDelay: `${index * 100}ms` }}
  >
    {feature}
  </span>
))}
        </div>

        {/* Footer note */}
        <p className="text-center text-slate-500 text-sm mt-8">
          Secure • Private • Powerful
        </p>
      </div>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}