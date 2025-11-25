import React, { useCallback } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelect }) => {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="max-w-xl mx-auto"
    >
      <label className="relative flex flex-col items-center justify-center w-full h-64 border-2 border-gray-700 border-dashed rounded-3xl cursor-pointer bg-gray-900/50 hover:bg-gray-800/50 hover:border-green-500/50 transition-all duration-300 group">
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
          <div className="p-4 bg-gray-800 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
            <Upload className="w-8 h-8 text-green-400" />
          </div>
          <p className="mb-2 text-xl font-semibold text-white">
            Upload Chat Screenshot
          </p>
          <p className="text-sm text-gray-400">
            Drag & drop or click to select
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 bg-black/20 px-3 py-1 rounded-full">
            <ImageIcon className="w-3 h-3" />
            <span>Supports JPG, PNG, WebP</span>
          </div>
        </div>
        <input
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleChange}
        />
      </label>
    </div>
  );
};