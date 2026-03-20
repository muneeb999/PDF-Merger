const { PDFDocument, rgb } = require('pdf-lib');
const fs = require('fs').promises;

async function createSample(name, pageCount) {
  const pdfDoc = await PDFDocument.create();
  for (let i = 1; i <= pageCount; i++) {
    const page = pdfDoc.addPage([600, 400]);
    page.drawText(`PDF ${name} - Page ${i}`, { x: 50, y: 350, size: 30, color: rgb(0, 0.5, 0.7) });
  }
  const pdfBytes = await pdfDoc.save();
  await fs.writeFile(`./input/${name}.pdf`, pdfBytes);
  console.log(`Generated ${name}.pdf with ${pageCount} pages.`);
}

// (async () => {
//   if (!require('fs').existsSync('./input')) require('fs').mkdirSync('./input');
//   await createSample('fileA', 10);
//   await createSample('fileB', 3);
// })();

module.exports = { createSample };