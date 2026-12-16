function notFound(_req, res, _next) {
  res.status(404).json({ error: 'API endpoint not found.' });
}

function errorHandler(err, _req, res, _next) {
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum allowed size is 5MB per image.' });
    }
    return res.status(400).json({ error: err.message });
  }

  if (err.name === 'ZodError') {
    return res.status(400).json({
      error: 'Validation failed.',
      details: err.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
    });
  }

  const statusCode = err.statusCode || 500;
  const message = statusCode < 500 ? err.message : 'An unexpected server error occurred.';
  if (process.env.NODE_ENV !== 'production' && statusCode >= 500) {
    console.error('[Server Error]', err);
  }
  res.status(statusCode).json({ error: message });
}

module.exports = { notFound, errorHandler };
