import { Router } from 'express';
import uploadRoute from './upload.route';
import galleryRoute from './gallery.route';

const router = Router();

router.use('/api/upload', uploadRoute);

router.use('/api/gallery', galleryRoute);

router.get('/health', (_, res) => res.json({ status: 'OK' }));

export default router;