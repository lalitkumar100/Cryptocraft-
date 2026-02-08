import React from 'react';

export default function LoadingSpinner({ message = 'Processing your image...' }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-6">
        {/* Animated spinner */}
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-slate-700/50 border-t-teal-400 animate-spin" />
          <div className="absolute inset-2 rounded-full border-4 border-slate-700/30 border-t-amber-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '3s' }} />
        </div>
        
        {/* Loading text */}
        <div className="text-center">
          <p className="text-slate-200 font-medium text-lg">{message}</p>
          <p className="text-slate-400 text-sm mt-2">Please wait...</p>
        </div>
      </div>
    </div>
  );
}