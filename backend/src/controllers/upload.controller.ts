import { Request, Response } from 'express';
import { uploadImageService } from '../services/upload.service';

export async function upload(req: Request, res: Response) {
  try {
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No images provides' });
    }

    const result = await uploadImageService(files);

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Upload failed' });
  }
}