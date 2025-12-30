
import React, { useRef } from 'react';

interface ImageUploaderProps {
  onUpload: (base64: string) => void;
  onClear: () => void;
  currentImage: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload, onClear, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerInput = () => {
    fileInputRef.current?.click();
  };

  if (currentImage) {
    return (
      <button
        onClick={onClear}
        className="bg-red-100 hover:bg-red-200 text-red-600 px-6 py-3 rounded-full font-bold transition-colors shadow-sm"
      >
        Start Over 🔄
      </button>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <button
        onClick={triggerInput}
        className="w-full group relative overflow-hidden bg-white border-4 border-dashed border-sky-300 rounded-3xl p-12 text-center transition-all hover:border-sky-500 hover:bg-sky-50"
      >
        <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">📸</div>
        <p className="text-2xl font-bold text-sky-800 mb-1">Pick a Photo!</p>
        <p className="text-sky-500">Click here to start the fun</p>
      </button>
    </div>
  );
};
