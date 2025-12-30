import React from 'react';
import type { UploadedImage } from '../types/ImageFile';

interface Props {
  images: UploadedImage[];
  onClick: (img: UploadedImage) => void;
}

function ImagePreview({ images, onClick }: Props) {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-3 mt-6'>
      {images.map((img, idx) => (
        <div
          key={idx}
          className='w-full aspect-square overflow-hidden rounded-lg cursor-pointer'
          onClick={() => onClick(img)}
        >
          <img
            src={img.url}
            alt={img.name}
            loading='lazy'
            className='w-full h-full object-cover hover:scale-105 transition'
          />
        </div>
      ))}
    </div>
  );
}

export default React.memo(ImagePreview);