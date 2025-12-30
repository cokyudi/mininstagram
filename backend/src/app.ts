import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import { ensureBucket } from './services/bucket.service';
import router from './routes';
import multer from 'multer';

dotenv.config();

export async function createApp() {
  await connectDB();
  await ensureBucket(process.env.MINIO_BUCKET!);

  const app = express();
  app.use(
    cors({
      origin: 'http://localhost:5173',
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(router);
  
  app.use((err: unknown, _: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err instanceof multer.MulterError) {
      switch(err.code) {
        case 'LIMIT_FILE_SIZE':
          return res.status(400).json({
            error: 'Each image must be smaller than 50MB.',
          });
        case 'LIMIT_FILE_COUNT':
          return res.status(400).json({
            error: 'Maximum 20 images allowed.',
          });
        default:
          return res.status(400).json({ error: err.message });
      }
    }

    if (err instanceof Error) {
      return res.status(400).json({ error: err.message });
    }

    next(err);
  });

  return app;
}