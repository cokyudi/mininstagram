import multer from 'multer';
import { ACCEPTED_TYPES, MAX_FILES, MAX_FILE_SIZE } from '../constants/upload.constant';

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    files: MAX_FILES,
    fileSize: MAX_FILE_SIZE
  },
  fileFilter: (_, file, callback) => {
    if (!ACCEPTED_TYPES.includes(file.mimetype)) {
      callback(new Error('Invalid file type. Only images are allowed.'));
      return;
    }
    callback(null, true);
  }
});