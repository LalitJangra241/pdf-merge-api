function authenticate(req, res, next) {
  const apiKey = process.env.API_KEY;
  if (!apiKey) { console.warn('API_KEY not set'); return next(); }
  if (req.headers['x-api-key'] !== apiKey)
    return res.status(401).json({ error: 'Unauthorized' });
  next();
}

function validateMergeRequest(req, res, next) {
  const { files } = req.body;
  if (!Array.isArray(files) || files.length < 2)
    return res.status(400).json({ error: 'Provide at least 2 PDF files' });
  if (files.length > 20)
    return res.status(400).json({ error: 'Maximum 20 files allowed' });
  next();
}

module.exports = { authenticate, validateMergeRequest };
