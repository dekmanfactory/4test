/**
 * Converts PDF pages to Base64 image strings.
 * Uses the pdf.js library loaded via CDN in index.html.
 */
export const convertPdfToImages = async (file: File): Promise<string[]> => {
  return new Promise((resolve, reject) => {
    const fileReader = new FileReader();

    fileReader.onload = async () => {
      try {
        const typedarray = new Uint8Array(fileReader.result as ArrayBuffer);
        
        // Load the PDF document
        const pdf = await window.pdfjsLib.getDocument(typedarray).promise;
        const maxPages = pdf.numPages;
        const images: string[] = [];
        
        // Limit pages to prevent browser memory crash (e.g., max 30 pages)
        // Adjust this limit based on your needs.
        const pageLimit = Math.min(maxPages, 50); 

        // Iterate through pages
        for (let i = 1; i <= pageLimit; i++) {
          const page = await pdf.getPage(i);
          
          // Set scale for quality (1.5 ~ 2.0 is usually good for OCR)
          const viewport = page.getViewport({ scale: 1.5 });
          
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          
          if (!context) {
            throw new Error("Canvas context could not be created.");
          }

          canvas.height = viewport.height;
          canvas.width = viewport.width;

          // Render PDF page into canvas context
          await page.render({
            canvasContext: context,
            viewport: viewport
          }).promise;

          // Convert canvas to Base64 string (JPEG to save size)
          const base64Data = canvas.toDataURL('image/jpeg', 0.8);
          images.push(base64Data);
        }

        resolve(images);
      } catch (error) {
        console.error("PDF to Image conversion error:", error);
        reject(new Error("PDF를 이미지로 변환하는 중 오류가 발생했습니다."));
      }
    };

    fileReader.onerror = () => {
      reject(new Error("파일을 읽을 수 없습니다."));
    };

    fileReader.readAsArrayBuffer(file);
  });
};