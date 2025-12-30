import { Router } from 'express';
import { gallery } from '../controllers/gallery.controller';

const router = Router();

router.get('/', gallery);

export default router;