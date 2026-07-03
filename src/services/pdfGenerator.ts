import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Contract } from '../types/Contract';

export const generateContractPDF = async (contract: Contract): Promise<void> => {
  try {
    // Find the contract preview element
    let element = document.getElementById('contract-preview-hidden');
    
    if (!element) {
      console.error('Contract preview element not found');
      alert('Impossible de générer le PDF. Veuillez d\'abord afficher l\'aperçu du contrat.');
      return;
    }

    // Ensure the element is visible and properly rendered
    const originalDisplay = element.style.display;
    const originalVisibility = element.style.visibility;
    const originalPosition = element.style.position;
    const originalLeft = element.style.left;
    const originalTop = element.style.top;
    
    // Make element visible for capture
    element.style.display = 'block';
    element.style.visibility = 'visible';
    element.style.position = 'static';
    element.style.left = 'auto';
    element.style.top = 'auto';

    // Wait for rendering
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('Element found:', element);
    console.log('Element dimensions:', {
      width: element.offsetWidth,
      height: element.offsetHeight,
      scrollWidth: element.scrollWidth,
      scrollHeight: element.scrollHeight
    });

    // Create canvas with optimized settings
    const canvas = await html2canvas(element, {
      scale: 1, // Reduced scale to avoid memory issues
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight,
      logging: true, // Enable logging for debugging
      removeContainer: false,
      foreignObjectRendering: false, // Disable for better compatibility
      onclone: (clonedDoc) => {
        console.log('Cloning document...');
        // Hide print button in cloned document
        const printButtons = clonedDoc.querySelectorAll('.print\\:hidden');
        printButtons.forEach(btn => {
          (btn as HTMLElement).style.display = 'none';
        });
        
        // Ensure all styles are applied
        const allElements = clonedDoc.querySelectorAll('*');
        allElements.forEach(el => {
          const element = el as HTMLElement;
          if (element.style) {
            element.style.webkitPrintColorAdjust = 'exact';
            element.style.colorAdjust = 'exact';
          }
        });
      }
    });

    console.log('Canvas created:', {
      width: canvas.width,
      height: canvas.height
    });

    // Restore original styles
    element.style.display = originalDisplay;
    element.style.visibility = originalVisibility;
    element.style.position = originalPosition;
    element.style.left = originalLeft;
    element.style.top = originalTop;

    if (canvas.width === 0 || canvas.height === 0) {
      throw new Error('Canvas has zero dimensions');
    }

    // Create PDF
    const imgData = canvas.toDataURL('image/png', 1.0);
    
    if (imgData === 'data:,') {
      throw new Error('Canvas is empty');
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
      putOnlyUsedFonts: true,
      floatPrecision: 16
    });

    // Remove any potential watermarks by setting PDF metadata
    pdf.setProperties({
      title: `Contrat ${contract.contractNumber}`,
      subject: 'Contrat de Location - Exotic Rent A Car',
      author: 'Exotic Rent A Car',
      creator: 'Exotic Rent A Car',
      producer: 'Exotic Rent A Car'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    // Calculate aspect ratio to fit the content properly
    const canvasAspectRatio = canvas.height / canvas.width;
    const pdfAspectRatio = pdfHeight / pdfWidth;
    
    let imgWidth = pdfWidth;
    let imgHeight = pdfWidth * canvasAspectRatio;
    
    if (imgHeight > pdfHeight) {
      imgHeight = pdfHeight;
      imgWidth = pdfHeight / canvasAspectRatio;
    }
    
    // Center the image
    const x = (pdfWidth - imgWidth) / 2;
    const y = (pdfHeight - imgHeight) / 2;
    
    // Add image without compression to avoid quality loss and potential watermarks
    pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight, undefined, 'NONE');
    
    // Generate filename
    const filename = `contract_${contract.contractNumber.replace('/', '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
    
    // Save the PDF
    pdf.save(filename);
    
    console.log('PDF generated successfully');
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert(`Erreur lors de la génération du PDF: ${error.message}`);
  }
};