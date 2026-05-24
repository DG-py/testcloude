import { buildPrompt } from '../utils/promptBuilder.js';
import { generateKitchenImage } from '../services/replicate.service.js';

export const generate = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'photo field is required (multipart/form-data)' });
    }

    const { style, facade, countertop } = req.body;
    if (!style || !facade || !countertop) {
      return res
        .status(400)
        .json({ error: 'style, facade and countertop fields are required' });
    }

    const prompt = buildPrompt({ style, facade, countertop });

    const imageUrl = await generateKitchenImage({
      imageBuffer: req.file.buffer,
      mimetype: req.file.mimetype,
      prompt,
    });

    res.json({ imageUrl, prompt });
  } catch (err) {
    next(err);
  }
};
