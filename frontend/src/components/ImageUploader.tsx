import React from 'react';
import { useState, type DragEvent } from 'react';

type Props = {
  onUpload: (files: FileList) => void;
};

function ImageUploader({ onUpload }: Props) {
  const [dragActive, setDragActive] = useState(false);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <div
      className={`
        border-2 border-dashed p-8 rounded-xl bg-gray-50 text-center transition
        ${dragActive ? 'border-[#EB0A1E] bg-blue-50' : 'border-gray-300'}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <p className='mb-4 text-gray-600'>Upload (Max 20 images / 50MB each)</p>

      <p className='text-gray-400 mb-4'>Drag & Drop images here</p>

      <label className='inline-block'>
        <span
          className='bg-[#EB0A1E] text-white px-4 py-2 rounded-md cursor-pointer hover:bg-red-500 transition'
        >
          Choose Images
        </span>
        <input
          type='file'
          accept='image/*'
          multiple
          onChange={handleFileSelect}
          className='hidden'
        />
      </label>
    </div>
  );
}

export default React.memo(ImageUploader);