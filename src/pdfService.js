const { PDFDocument } = require('pdf-lib');

async function mergePDFs(base64Files) {
  const merged = await PDFDocument.create();
  for (const b64 of base64Files) {
    const bytes = Buffer.from(b64, 'base64');
    const pdf = await PDFDocument.load(bytes);
    const pages = await merged.copyPages(pdf, pdf.getPageIndices());
    pages.forEach(p => merged.addPage(p));
  }
  return await merged.save();
}

module.exports = { mergePDFs };
