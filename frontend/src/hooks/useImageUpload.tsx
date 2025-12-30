import { useCallback, useState } from 'react';
import type { UploadedImage, UploadedImageResponse, ErrorType } from '../types/ImageFile';
import { ACCEPTED_TYPES } from '../constants/ImageConstants';

const apiUrl = import.meta.env.VITE_API_URL;

export function useImageUpload() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [progress, setProgress] = useState<number>(0);
  const [uploading, setUploading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorType>(null);

  const showError = (msg: string) => {
    setError({
      message: msg,
      id: Date.now()
    });
    setTimeout(() => setError(null), 3000);
  };

  const uploadImages = useCallback(async (files: FileList) => {
    if (files.length > 20) {
      showError('Max 20 images allowed.');
      return;
    }

    const validFiles = Array.from(files).filter((file) => {
      if (file.size > 50 * 1024 * 1024) {
        showError(`${file.name} exceeds 50MB`);
        return false;
      }

      if (!ACCEPTED_TYPES.includes(file.type)) {
        showError(`${file.name} is not a valid image file`);
        return false;
      }
      
      return true;
    });

    if (validFiles.length === 0) return;

    const formData = new FormData();
    validFiles.forEach((file) => formData.append('images', file));

    try {
      setUploading(true);
      setProgress(0);

      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.open('POST', `${apiUrl}/upload`);

        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const percent = Math.round((event.loaded / event.total) * 100);
            setProgress(percent);
          }
        };

        xhr.onerror = () => reject('Network error');
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const data: UploadedImageResponse[] = JSON.parse(xhr.responseText);

              const newImages = data.map((image, i) => ({
                url: image.presignedUrl,
                name: validFiles[i].name,
              }));

              setImages((prev) => [...prev, ...newImages]);
              resolve();
            } catch {
              reject('Invalid JSON response');
            }
          } else {
            reject('Server error');
          }
        };

        xhr.send(formData);
      });

    } catch (err) {
      console.error(err);
      showError('Upload failed. Check backend server.');
    }
    
    setUploading(false);
  },[]);
  
  return { images, uploadImages, progress, uploading, error };
}