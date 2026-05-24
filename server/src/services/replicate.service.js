import Replicate from 'replicate';
import { config } from '../config/env.js';
import { NEGATIVE_PROMPT } from '../utils/promptBuilder.js';

const replicate = new Replicate({ auth: config.replicate.token });

const bufferToDataUri = (buffer, mimetype) =>
  `data:${mimetype};base64,${buffer.toString('base64')}`;

/**
 * Runs SDXL + ControlNet Canny against a reference photo.
 * @returns {Promise<string>} URL of the generated image.
 */
export const generateKitchenImage = async ({ imageBuffer, mimetype, prompt }) => {
  const imageDataUri = bufferToDataUri(imageBuffer, mimetype);

  const output = await replicate.run(config.replicate.model, {
    input: {
      image: imageDataUri,
      prompt,
      negative_prompt: NEGATIVE_PROMPT,
      num_inference_steps: 30,
      guidance_scale: 7.5,
      controlnet_conditioning_scale: 0.8,
    },
  });

  const url = Array.isArray(output) ? output[0] : output;
  if (typeof url !== 'string') {
    throw new Error('Unexpected response from Replicate');
  }
  return url;
};
