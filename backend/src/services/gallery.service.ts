import { getImages } from './storage.service';
import { ImageModel } from '../models/image.model';

export const galleryImageService = async () => {
  const imagesData = await ImageModel.find().sort({ uploadedAt: -1 });

  const images = await getImages(imagesData);

  return images;
}