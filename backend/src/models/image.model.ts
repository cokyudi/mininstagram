import { Schema, model, Document, Model } from 'mongoose';
import { ImageType } from '../types/image'; 

export interface ImageDocument extends ImageType, Document {};

const imageSchema = new Schema<ImageDocument>(
  {
    filename: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    url: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now }
  },
  { collection: 'images' }
);

type ImageModelType = Model<ImageDocument> & {
  create(doc: ImageDocument): Promise<ImageDocument>; // 👈 remove array overload
};

export const ImageModel = model<ImageDocument>('Image', imageSchema) as ImageModelType;