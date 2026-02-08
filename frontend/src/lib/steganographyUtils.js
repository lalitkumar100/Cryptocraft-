// Calculate maximum message capacity based on image size
// For LSB steganography: typically 1 bit per color channel per pixel
// RGB image: 3 channels per pixel, so approximately 3 bits per pixel
// 1 byte = 8 bits

export const calculateCapacity = (imageSizeInBytes) => {
  // For a standard image, we can store roughly 0.375 bytes per pixel
  // This is approximately 3 bits per pixel (RGB)
  // But we reserve some bytes for metadata, so we use a conservative ratio
  
  // Average image pixel size in bytes: ~3 (RGB) or ~4 (RGBA)
  // Conservative estimate: 1 byte can be hidden per ~10-12 bytes of image
  const maxHiddenBytes = Math.floor(imageSizeInBytes / 8);
  
  // Convert bytes to characters (rough estimate)
  const maxCharacters = maxHiddenBytes;
  
  return {
    maxBytes: maxHiddenBytes,
    maxCharacters: maxCharacters,
    maxKB: (maxHiddenBytes / 1024).toFixed(2)
  };
};

// Format bytes to readable size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes, k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Validate image file
export const validateImageFile = (file) => {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/bmp'];
  const maxSize = 50 * 1024 * 1024; // 50 MB
  
  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file format. Please upload JPEG, PNG, WebP, or BMP.'
    };
  }
  
  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'File is too large. Maximum size is 50 MB.'
    };
  }
  
  return { valid: true };
};