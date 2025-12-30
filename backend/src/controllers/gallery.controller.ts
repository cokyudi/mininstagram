import { Response, Request } from 'express';
import { galleryImageService } from '../services/gallery.service';

export async function gallery(_: Request, res: Response) {
  try {
    const result = await galleryImageService();

    res.json(result);
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Get Images Failed' });
  }
}