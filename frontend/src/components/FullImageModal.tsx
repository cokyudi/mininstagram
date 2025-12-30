import React from 'react';
import type { UploadedImage } from '../types/ImageFile';

interface Props {
  image: UploadedImage | null;
  onClose: () => void;
}

function FullImageModal({ image, onClose }: Props) {
  if (!image) return null;

  return (
    <div
      data-testid='fullimage-modal'
      className='fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50'
      onClick={onClose}
    >
      <div
        className='p-2 bg-white/5 rounded-xl backdrop-blur-md'
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.url}
          alt={image.name}
          className='max-w-[90vw] max-h-[90vh] rounded-lg shadow-xl'
        />
      </div>
    </div>
  );
}

export default React.memo(FullImageModal);