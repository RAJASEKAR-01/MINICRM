export default function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError')
    return res.status(400).json({ success: false, message: Object.values(err.errors).map(e => e.message).join(', ') });
  if (err.name === 'CastError' || err.type === 'entity.parse.failed')
    return res.status(400).json({ success: false, message: 'Invalid input' });
  console.error(err);
  res.status(500).json({ success: false, message: 'Something went wrong' });
}
