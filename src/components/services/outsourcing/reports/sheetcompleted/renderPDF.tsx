import React from 'react';
// import { PdfDocument } from '@ironsoftware/ironpdf';

const HTMLToPDFComponent = () => {
  const convertHTMLToPDF = async (htmlContent: string) => {
      try {
        //   const pdf = await PdfDocument.fromHtml(htmlContent);
        //   await pdf.saveAs('generated_pdf.pdf');
        //   alert('PDF generated successfully!');
      } catch (error) {
          console.error('Error generating PDF:', error);
      }
  };

  return (
      <div>
          {/* Input HTML content */}
          <textarea onChange={(e) => convertHTMLToPDF(e.target.value)} />
      </div>
  );
};

export default HTMLToPDFComponent;
