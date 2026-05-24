const sanitize = (value) =>
  String(value || '')
    .trim()
    .replace(/[\r\n]+/g, ' ')
    .slice(0, 80);

export const buildPrompt = ({ style, facade, countertop }) => {
  const s = sanitize(style) || 'modern';
  const f = sanitize(facade) || 'matte';
  const c = sanitize(countertop) || 'stone';
  return `${s} kitchen, ${f} facades, ${c} countertop, photorealistic, architectural photography, 8k`;
};

export const NEGATIVE_PROMPT =
  'lowres, blurry, distorted geometry, watermark, text, deformed, ugly, cartoon, low quality';
