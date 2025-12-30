import { lazy, Suspense, useCallback, useState } from 'react';
import ImageUploader from '../components/ImageUploader';
import ProgressBar from '../components/ProgressBar';
import ErrorAlert from '../components/ErrorAlert';
import LoadingFallback from '../components/LoadingFallback';
import { useImageUpload } from '../hooks/useImageUpload';
import type { UploadedImage } from '../types/ImageFile';

const ImagePreview = lazy(() => import("../components/ImagePreview")); // lazy if complex logic like virtualization
const FullImageModal = lazy(() => import("../components/FullImageModal"));

export default function UploadPage() {
  const { images, uploadImages, progress, uploading, error } = useImageUpload();
  const [selected, setSelected] = useState<UploadedImage | null>(null);

  const handleSelectImage = useCallback((img: UploadedImage) => {
    setSelected(img);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <div className='p-6 max-w-3xl mx-auto'>
      <ErrorAlert error={error} />

      <h1 className='text-3xl font-bold mb-5'>Mininstagram ー Upload</h1>

      <ImageUploader onUpload={uploadImages} />

      {uploading && <ProgressBar progress={progress} />}

      <Suspense fallback={<LoadingFallback />}>
        <ImagePreview images={images} onClick={handleSelectImage} />
        <FullImageModal image={selected} onClose={handleCloseModal} />
      </Suspense>
    </div>
  );
}