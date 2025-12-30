import { uploadImage } from './storage.service';
import { ImageModel } from '../models/image.model';

export const uploadImageService = async (files: Express.Multer.File[]) => {
  const result = [];

  for (const file of files) {
    const uploaded = await uploadImage(file);

    const doc = await ImageModel.create({
      filename: uploaded.key,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      url: uploaded.url
    });

    const docWithPreSignedUrl = {
      originalName: doc.originalName,
      mimeType: file.mimetype,
      size: file.size,
      presignedUrl: uploaded.uploadUrl
    }

    result.push(docWithPreSignedUrl);
  }

  return result;
}