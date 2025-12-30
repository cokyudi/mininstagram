import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import type { GalleryImageItem, UploadedImage } from '../types/ImageFile';
import NoImages from '../components/NoImages';
import LoadingFallback from '../components/LoadingFallback';

const ImagePreview = lazy(() => import("../components/ImagePreview")); // lazy if complex logic like virtualization
const FullImageModal = lazy(() => import("../components/FullImageModal"));

const apiUrl = import.meta.env.VITE_API_URL;

export default function GalleryPage() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [selected, setSelected] = useState<UploadedImage | null>(null);

  useEffect(() => {
    fetch(`${apiUrl}/gallery`)
      .then((res) => res.json())
      .then((data) => {
        const listImages: UploadedImage[] = data.map(
          (item: GalleryImageItem) => ({
            url: item.presignedUrl,
            name: item.originalName
          })
        );
        setImages(listImages)
      });
  }, []);

  const handleOpen = useCallback((img: UploadedImage) => {
    setSelected(img);
  }, []);

  const handleClose = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <div className='p-6 max-w-3xl mx-auto'>
      <h1 className='text-3xl font-bold mb-5'>Mininstagram ー Gallery</h1>
      <Suspense
        fallback={<LoadingFallback />}
      >
        {images.length === 0 ? (
          <NoImages />
        ) : (
          <ImagePreview images={images} onClick={handleOpen} />
        )}

        <FullImageModal image={selected} onClose={handleClose} />
      </Suspense>
    </div>
  );
}