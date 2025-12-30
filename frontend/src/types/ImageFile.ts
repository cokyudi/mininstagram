export interface UploadedImage {
  url: string;
  name: string;
};

export interface UploadedImageResponse {
  presignedUrl: string
};

export interface GalleryImageItem {
  originalName: string,
  mimeType: string,
  size: number,
  presignedUrl: string
};

export type ErrorType = {
  message: string,
  id: number
} | null;