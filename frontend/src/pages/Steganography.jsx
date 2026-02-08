import React, { useState } from 'react';
import ImageUploader from '../components/steganography/ImageUploader';
import MessageInput from '../components/steganography/MessageInput';
import LoadingSpinner from '../components/steganography/LoadingSpinner';
import DownloadButton from '../components/steganography/DownloadButton';

export default function Steganography() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [maxCapacity, setMaxCapacity] = useState(0);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resultImage, setResultImage] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleImageSelect = (data) => {
    if (data) {
      setSelectedImage(data.file);
      setMaxCapacity(data.capacity.maxCharacters);
      setMessage('');
      setResultImage(null);
      setError(null);
      setSuccess(false);
    } else {
      setSelectedImage(null);
      setMaxCapacity(0);
      setMessage('');
      setResultImage(null);
    }
  };

  const handleMessageChange = (text) => {
    setMessage(text);
  };

  const handleEncrypt = async () => {
    if (!selectedImage || !message.trim()) {
      setError('Please select an image and enter a message');
      return;
    }

    if (message.length > maxCapacity) {
      setError('Message exceeds maximum capacity');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Create FormData
      const formData = new FormData();
      formData.append('image', selectedImage);
      formData.append('message', message);

      // Send to backend
      const response = await fetch('http://localhost:5000/api/steganography/encode', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to process image');
      }

      // Get the response as blob
      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);

      setResultImage(imageUrl);
      setSuccess(true);
      setMessage('');
    } catch (err) {
      setError(err.message || 'An error occurred during encoding');
      console.error('Steganography error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!resultImage) return;

    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `steganographied_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated background decorative elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" style={{ animationDelay: '2s' }} />
      <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" style={{ animationDelay: '4s' }} />

      {/* Loading spinner overlay */}
      {isLoading && <LoadingSpinner message="Encoding your message into the image..." />}

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-5xl md:text-6xl font-black mb-4 relative">
              <span className="bg-gradient-to-r from-teal-400 via-amber-400 to-red-400 bg-clip-text text-transparent">
                Steganography
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-amber-400 to-red-400 bg-clip-text text-transparent blur-xl opacity-30 -z-10">
                Steganography
              </div>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Hide your secret messages within images. Upload an image, enter your message, and let us encode it securely.
            </p>
          </div>

          {/* Main container */}
          <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 md:p-12 space-y-10 shadow-2xl">
            {/* Image Uploader */}
            <div>
              <ImageUploader onImageSelect={handleImageSelect} />
            </div>

            {/* Divider */}
            {selectedImage && <div className="h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />}

            {/* Message Input */}
            {selectedImage && (
              <div>
                <MessageInput
                  maxCapacity={maxCapacity}
                  onMessageChange={handleMessageChange}
                  isDisabled={isLoading}
                />
              </div>
            )}

            {/* Divider */}
            {selectedImage && message && <div className="h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />}

            {/* Encode Button */}
            {selectedImage && message && (
              <button
                onClick={handleEncrypt}
                disabled={isLoading}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  isLoading
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg hover:shadow-teal-500/50'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                {isLoading ? 'Encoding...' : 'Encode Message'}
              </button>
            )}

            {/* Success message and download button */}
            {success && resultImage && (
              <div className="space-y-4">
                <div className="p-4 bg-teal-500/10 border border-teal-500/30 rounded-lg flex items-start gap-3">
                  <svg className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-teal-300 font-semibold">Message encoded successfully!</p>
                    <p className="text-teal-200 text-sm mt-1">Your message has been securely hidden in the image.</p>
                  </div>
                </div>

                <DownloadButton
                  isLoading={isLoading}
                  isDisabled={false}
                  onDownload={handleDownload}
                  resultImage={resultImage}
                />
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
                <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-red-300">{error}</p>
              </div>
            )}
          </div>

          {/* Footer info */}
          <div className="mt-12 text-center">
            <p className="text-slate-500 text-sm">
              Your data is processed securely • No files are stored • Privacy guaranteed
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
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

        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </div>
  );
}