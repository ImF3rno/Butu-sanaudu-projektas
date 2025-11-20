export function notFound(req, res, next) {
  res.status(404).json({ error: 'Not Found' });
}

export function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const payload = {
    error: err.message || 'Internal Server Error'
  };
  if (req.app.get('env') === 'development') {
    payload.stack = err.stack;
  }
  res.status(status).json(payload);
}
