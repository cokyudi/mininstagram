import { describe, it, expect, vi, beforeEach } from 'vitest';
import { galleryImageService } from '../services/gallery.service';
import { ImageModel } from '../models/image.model';
import { getImages } from '../services/storage.service';
import type { ImageType } from '../types/image';

vi.mock('../models/image.model', () => ({
  ImageModel: {
    find: vi.fn(),
  },
}));

vi.mock('../services/storage.service', () => ({
  getImages: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('galleryImageService', () => {
  it('loads images from DB and returns signed images', async () => {
    const mockDbImages: ImageType[] = [
      {
        filename: 'test.png',
        originalName: 'test.png',
        mimeType: 'image/png',
        size: 123,
        url: 'http://minio/test.png',
        uploadedAt: new Date(),
      },
    ];

    (ImageModel.find as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      sort: vi.fn().mockResolvedValue(mockDbImages),
    });

    const mockSignedImages = [
      {
        originalName: 'test.png',
        mimeType: 'image/png',
        size: 123,
        presignedUrl: 'http://signed-url.com/test.png',
      },
    ];

    (getImages as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(mockSignedImages);

    const result = await galleryImageService();

    expect(ImageModel.find).toHaveBeenCalled();
    expect(getImages).toHaveBeenCalledWith(mockDbImages);
    expect(result).toEqual(mockSignedImages);
  });

  it('throws error when DB fails', async () => {
    (ImageModel.find as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      sort: vi.fn().mockRejectedValue(new Error('DB error')),
    });

    await expect(galleryImageService()).rejects.toThrow('DB error');
  });
});