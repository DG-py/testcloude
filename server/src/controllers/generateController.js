import { buildPrompt } from '../utils/promptBuilder.js';
import { generateKitchenImage } from '../services/replicateService.js';

export async function generateKitchen(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'photo file is required' });
    }

    const { facade, countertop, style } = req.body;
    const prompt = buildPrompt({ style, facade, countertop });

    const imageUrl = await generateKitchenImage({
      photoBuffer: req.file.buffer,
      photoMimeType: req.file.mimetype,
      prompt,
    });

    res.json({ imageUrl, prompt });
  } catch (err) {
    next(err);
  }
}
