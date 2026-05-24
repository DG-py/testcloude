import { Router } from 'express';
import { uploadPhoto } from '../middleware/upload.js';
import { generateKitchen } from '../controllers/generateController.js';

const router = Router();

router.post('/', uploadPhoto, generateKitchen);

export default router;
