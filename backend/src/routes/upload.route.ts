import { Router } from 'express';
import { upload as uploadController } from '../controllers/upload.controller';
import { uploadMiddleware } from '../middleware/upload.middleware';

const router = Router();

router.post('/', uploadMiddleware.array('images', 20), uploadController);

export default router;