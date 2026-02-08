/**
 * Triggers the browser's print dialog which allows users to save as PDF
 * This is a lightweight alternative to html2canvas + jsPDF that uses native browser capabilities
 * @param filename - Suggested filename for the PDF (browser may ignore this)
 */
export async function exportToPdf(element: HTMLElement, filename: string = 'paper.pdf'): Promise<void> {
  try {
    // Store the original document title
    const originalTitle = document.title;
    
    // Set the document title to the desired filename (some browsers use this for the PDF name)
    document.title = filename.replace('.pdf', '');
    
    // Trigger the print dialog
    window.print();
    
    // Restore the original title after a short delay
    setTimeout(() => {
      document.title = originalTitle;
    }, 100);
  } catch (error) {
    console.error('Error opening print dialog:', error);
    throw new Error('Failed to open print dialog');
  }
}
