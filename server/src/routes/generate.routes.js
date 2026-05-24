import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { generate } from '../controllers/generate.controller.js';

const router = Router();

router.post('/generate', upload.single('photo'), generate);

export default router;
