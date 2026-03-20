const { PDFDocument } = require('pdf-lib');
const fs = require('fs').promises;
const { createSample } = require('./generate_samples');

/**
 * Merges multiple PDFs into one.
 * @param {string[]} inputPaths - Array of paths to source PDFs
 * @param {string} outputPath - Target path for the merged PDF
 */

async function mergePDFs(inputPaths, outputPath) {
  try {
    const mergedPdf = await PDFDocument.create();

    for (const path of inputPaths) {
      const pdfBytes = await fs.readFile(path);
      const pdf = await PDFDocument.load(pdfBytes);
      
      // Efficiently copy all pages from source to the new document
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();
    
    if (!require('fs').existsSync('./output')) require('fs').mkdirSync('./output');
    await fs.writeFile(outputPath, mergedPdfBytes);
    
    console.log(`Success! Merged document saved to: ${outputPath}`);
  } catch (error) {
    console.error('Error during PDF merging:', error.message);
  }
}

// Execution
const filesToMerge = ['./input/fileA.pdf', './input/fileB.pdf'];
const destination = './output/merged.pdf';


(async () => {
  if (!require('fs').existsSync('./input')) require('fs').mkdirSync('./input');
  await createSample('fileA', 10);
  await createSample('fileB', 3);
})();

(async () => {
  const startTime = performance.now();
  await mergePDFs(filesToMerge, destination);
  const endTime = performance.now();
  console.log(`Execution time: ${(endTime - startTime).toFixed(2)} ms`);
})();