const DEFAULTS = {
  style: 'modern',
  facade: 'matte white',
  countertop: 'stone',
};

export function buildPrompt({ style, facade, countertop }) {
  const s = (style || DEFAULTS.style).trim();
  const f = (facade || DEFAULTS.facade).trim();
  const c = (countertop || DEFAULTS.countertop).trim();
  return `${s} kitchen, ${f} facades, ${c} countertop, photorealistic, architectural photography, 8k`;
}

export const NEGATIVE_PROMPT =
  'lowres, blurry, distorted geometry, extra walls, watermark, text, logo, people';
