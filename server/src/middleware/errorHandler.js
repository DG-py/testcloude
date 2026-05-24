import multer from 'multer';

export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }
  const status = err.status || 500;
  const message = err.expose ? err.message : err.message || 'Internal Server Error';
  console.error('[error]', err);
  res.status(status).json({ error: message });
};
