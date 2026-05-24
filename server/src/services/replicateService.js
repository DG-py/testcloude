import Replicate from 'replicate';
import { NEGATIVE_PROMPT } from '../utils/promptBuilder.js';

let client = null;

function getClient() {
  if (client) return client;
  const token = process.env.REPLICATE_API_TOKEN;
  if (!token || token === 'r8_replace_me') {
    const err = new Error('REPLICATE_API_TOKEN is not configured');
    err.status = 500;
    throw err;
  }
  client = new Replicate({ auth: token });
  return client;
}

function bufferToDataUri(buffer, mimeType) {
  return `data:${mimeType};base64,${buffer.toString('base64')}`;
}

export async function generateKitchenImage({ photoBuffer, photoMimeType, prompt }) {
  const version = process.env.REPLICATE_MODEL_VERSION;
  if (!version) {
    const err = new Error('REPLICATE_MODEL_VERSION is not configured');
    err.status = 500;
    throw err;
  }

  const image = bufferToDataUri(photoBuffer, photoMimeType);

  const output = await getClient().run(version, {
    input: {
      image,
      prompt,
      a_prompt: 'best quality, extremely detailed, interior design',
      n_prompt: NEGATIVE_PROMPT,
      num_samples: '1',
      image_resolution: '768',
      ddim_steps: 25,
      scale: 9,
      low_threshold: 100,
      high_threshold: 200,
    },
  });

  const url = Array.isArray(output) ? output[output.length - 1] : output;
  if (typeof url !== 'string') {
    const err = new Error('Unexpected response from Replicate');
    err.status = 502;
    throw err;
  }
  return url;
}
