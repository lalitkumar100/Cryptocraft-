import React, { useState, useRef } from 'react';
import { validateImageFile, calculateCapacity, formatFileSize } from '../../lib/steganographyUtils';

export default function ImageUploader({ onImageSelect }) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [capacity, setCapacity] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (file) => {
    setError(null);
    
    // Validate file
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    // Calculate capacity
    const cap = calculateCapacity(file.size);
    setCapacity(cap);
    setSelectedFile(file);
    
    // Call parent callback
    onImageSelect({ file, capacity: cap });
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setCapacity(null);
    setError(null);
    fileInputRef.current.value = '';
    onImageSelect(null);
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-slate-100 mb-2">Upload Image</h2>
      <p className="text-slate-400 text-sm mb-6">Select the image where you want to hide your message</p>

      {!selectedFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-300 cursor-pointer ${
            isDragging
              ? 'border-teal-400 bg-teal-500/10'
              : 'border-slate-600 hover:border-slate-500 bg-slate-800/30'
          }`}
        >
          <svg
            className="w-16 h-16 mx-auto mb-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8m0 0l-4 4m4-4l4 4"
            />
          </svg>

          <p className="text-slate-300 font-medium mb-2">Drag and drop your image here</p>
          <p className="text-slate-400 text-sm mb-4">or click to browse</p>

          <button
            onClick={() => fileInputRef.current.click()}
            className="px-6 py-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-teal-500/50"
          >
            Select Image
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInputChange}
            className="hidden"
          />

          <p className="text-slate-500 text-xs mt-6">Supported: JPEG, PNG, WebP, BMP (Max 50 MB)</p>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 border border-slate-700">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-teal-500/20 border border-teal-500/50">
                <svg className="h-8 w-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-slate-100 font-semibold truncate">{selectedFile.name}</h3>
              <p className="text-slate-400 text-sm mt-1">{formatFileSize(selectedFile.size)}</p>

              {capacity && (
                <div className="mt-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-400" />
                    <p className="text-slate-300 text-sm">
                      <span className="font-semibold text-teal-400">{capacity.maxCharacters.toLocaleString()}</span> characters max
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <p className="text-slate-300 text-sm">
                      <span className="font-semibold text-amber-400">{capacity.maxKB}</span> KB can be hidden
                    </p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleClear}
              className="text-slate-400 hover:text-red-400 transition-colors p-1"
              title="Remove image"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          <div className="w-full bg-slate-700/30 rounded-lg overflow-hidden h-1">
            <div className="bg-gradient-to-r from-teal-400 to-teal-500 h-full w-full" />
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
          <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}