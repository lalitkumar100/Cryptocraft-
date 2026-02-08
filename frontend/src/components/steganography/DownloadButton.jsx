import React from 'react';

export default function DownloadButton({ isLoading, isDisabled, onDownload, resultImage }) {
  const handleDownload = () => {
    if (resultImage && onDownload) {
      onDownload();
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isDisabled || isLoading || !resultImage}
      className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
        isDisabled || isLoading || !resultImage
          ? 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'
          : 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg hover:shadow-teal-500/50'
      }`}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
      Download Steganographied Image
    </button>
  );
}