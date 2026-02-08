import React, { useState, useEffect } from 'react';

export default function MessageInput({ maxCapacity, onMessageChange, isDisabled }) {
  const [message, setMessage] = useState('');
  const [charCount, setCharCount] = useState(0);
  const [isExceeded, setIsExceeded] = useState(false);

  useEffect(() => {
    setCharCount(message.length);
    setIsExceeded(message.length > maxCapacity);
  }, [message, maxCapacity]);

  const handleMessageChange = (e) => {
    const text = e.target.value;
    setMessage(text);
    onMessageChange(text);
  };

  const handleClear = () => {
    setMessage('');
    onMessageChange('');
  };

  const getPercentage = () => {
    if (maxCapacity === 0) return 0;
    return Math.min((charCount / maxCapacity) * 100, 100);
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-slate-100 mb-2">Enter Message</h2>
      <p className="text-slate-400 text-sm mb-6">Type the message you want to hide in the image</p>

      <div className="space-y-4">
        {/* Textarea */}
        <textarea
          value={message}
          onChange={handleMessageChange}
          disabled={isDisabled || maxCapacity === 0}
          placeholder={
            maxCapacity === 0
              ? 'Please upload an image first...'
              : `Enter your secret message here (max ${maxCapacity.toLocaleString()} characters)...`
          }
          rows="8"
          className={`w-full px-4 py-3 bg-slate-800 border rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none transition-all duration-300 resize-none ${
            isDisabled || maxCapacity === 0
              ? 'opacity-50 cursor-not-allowed border-slate-700'
              : isExceeded
              ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
              : 'border-slate-600 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20'
          }`}
        />

        {/* Character count and progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <span className={`text-sm font-medium ${isExceeded ? 'text-red-400' : 'text-slate-300'}`}>
                {charCount.toLocaleString()} / {maxCapacity.toLocaleString()}
              </span>
              <span className="text-slate-500 text-xs ml-2">characters</span>
            </div>
            {message && (
              <button
                onClick={handleClear}
                className="text-slate-400 hover:text-slate-300 transition-colors text-sm font-medium"
              >
                Clear
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-700/30 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                isExceeded
                  ? 'bg-gradient-to-r from-red-500 to-red-400'
                  : 'bg-gradient-to-r from-teal-400 to-teal-500'
              }`}
              style={{ width: `${getPercentage()}%` }}
            />
          </div>

          {/* Warning message */}
          {isExceeded && (
            <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <svg className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-red-300 text-sm">Message exceeds maximum capacity!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}