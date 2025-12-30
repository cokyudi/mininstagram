import { PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { s3 } from '../config/s3';
import { publicS3 } from '../config/publicS3';
import { ImageType } from '../types/image';

export async function uploadImage(file: Express.Multer.File) {
  const key = `${Date.now()}_${file.originalname}`;
  const command = new PutObjectCommand({
    Bucket: process.env.MINIO_BUCKET,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype
  });

  const preSignedCommand = new GetObjectCommand({
    Bucket: process.env.MINIO_BUCKET,
    Key: key,
  });

  await s3.send(command);
  const uploadUrl = await getSignedUrl(
    publicS3, 
    preSignedCommand, 
    { 
      expiresIn: 3600,
    }
  );
  
  return {
    uploadUrl,
    key,
    url: `${process.env.MINIO_PUBLIC_URL}/${process.env.MINIO_BUCKET}/${key}`
  };
}

export async function getImages(imagesData: ImageType[]) {
  const results = [];
  for (const imageData of imagesData) {
    const preSignedCommand = new GetObjectCommand({
      Bucket: process.env.MINIO_BUCKET,
      Key: imageData.filename,
    });

    const presignedUrl = await getSignedUrl(
      publicS3,
      preSignedCommand,
      { expiresIn: 3600 }
    );

    results.push({
      originalName: imageData.originalName,
      mimeType: imageData.mimeType,
      size: imageData.size,
      presignedUrl,
    });
  }

  return results;
}
