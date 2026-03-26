const express = require('express');
const { mergePDFs } = require('./pdfService');
const { authenticate, validateMergeRequest } = require('./middleware');

const app = express();
app.use(express.json({ limit: '20mb' }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.post('/merge', authenticate, validateMergeRequest, async (req, res) => {
  try {
    const mergedPdf = await mergePDFs(req.body.files);
    res.set('Content-Type', 'application/pdf');
    res.send(Buffer.from(mergedPdf));
  } catch (err) {
    console.error('Merge error:', err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
