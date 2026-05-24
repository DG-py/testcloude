import multer from 'multer';

const MAX_FILE_BYTES = 10 * 1024 * 1024;

const storage = multer.memoryStorage();

function fileFilter(_req, file, cb) {
  if (!file.mimetype.startsWith('image/')) {
    const err = new Error('Only image uploads are allowed');
    err.status = 400;
    return cb(err);
  }
  cb(null, true);
}

export const uploadPhoto = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_BYTES },
}).single('photo');
