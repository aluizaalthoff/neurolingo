/**
 * PDF Service
 * Handles PDF loading, text extraction, and content processing
 */

import * as pdfjs from 'pdfjs-dist';

// Set up worker for PDF parsing
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export interface PDFPage {
  pageNumber: number;
  text: string;
  width: number;
  height: number;
}

export interface ExtractedWord {
  text: string;
  pageNumber: number;
  x: number;
  y: number;
  width: number;
  height: number;
  charIndex: number; // Position in the full text
  lineIndex: number;
  wordIndex: number;
}

class PDFService {
  private pdf: pdfjs.PDFDocument | null = null;
  private pages: PDFPage[] = [];
  private allText: string = '';
  private wordPositions: ExtractedWord[] = [];

  /**
   * Load a PDF from URL
   */
  async loadPDF(url: string): Promise<void> {
    try {
      this.pdf = await pdfjs.getDocument(url).promise;
      await this.extractAllPages();
      this.extractWordPositions();
    } catch (error) {
      console.error('Error loading PDF:', error);
      throw new Error('Failed to load PDF file');
    }
  }

  /**
   * Load PDF from file (React Native)
   */
  async loadPDFFromFile(filePath: string): Promise<void> {
    try {
      const fileData = await fetch(`file://${filePath}`);
      const arrayBuffer = await fileData.arrayBuffer();
      this.pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      await this.extractAllPages();
      this.extractWordPositions();
    } catch (error) {
      console.error('Error loading PDF from file:', error);
      throw new Error('Failed to load PDF file');
    }
  }

  /**
   * Extract text from all pages
   */
  private async extractAllPages(): Promise<void> {
    if (!this.pdf) throw new Error('PDF not loaded');

    this.pages = [];
    let fullText = '';

    for (let pageNum = 1; pageNum <= this.pdf.numPages; pageNum++) {
      const page = await this.pdf.getPage(pageNum);
      const textContent = await page.getTextContent();

      // Extract text
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');

      // Get page dimensions
      const viewport = page.getViewport({ scale: 1 });

      this.pages.push({
        pageNumber: pageNum,
        text: pageText,
        width: viewport.width,
        height: viewport.height,
      });

      fullText += pageText + '\n';
    }

    this.allText = fullText;
  }

  /**
   * Extract word positions for highlighting
   */
  private extractWordPositions(): void {
    this.wordPositions = [];

    let charIndex = 0;
    let wordId = 0;

    this.pages.forEach((page) => {
      const lines = page.text.split('\n');

      lines.forEach((line, lineIndex) => {
        const words = line.split(/\s+/).filter(w => w.length > 0);

        words.forEach((word, wordIndex) => {
          const wordStart = page.text.indexOf(word, charIndex);

          if (wordStart !== -1) {
            this.wordPositions.push({
              text: word,
              pageNumber: page.pageNumber,
              x: 0, // Would need pdf.js item coordinates for precise positioning
              y: 0,
              width: 0,
              height: 0,
              charIndex: charIndex,
              lineIndex,
              wordIndex,
            });

            charIndex = wordStart + word.length;
            wordId++;
          }
        });

        charIndex = page.text.indexOf(line) + line.length + 1;
      });
    });
  }

  /**
   * Get all pages
   */
  getPages(): PDFPage[] {
    return this.pages;
  }

  /**
   * Get a specific page
   */
  getPage(pageNumber: number): PDFPage | undefined {
    return this.pages.find(p => p.pageNumber === pageNumber);
  }

  /**
   * Get all text
   */
  getAllText(): string {
    return this.allText;
  }

  /**
   * Get page count
   */
  getPageCount(): number {
    return this.pdf?.numPages || 0;
  }

  /**
   * Find words in text (for search)
   */
  findWords(searchTerm: string): ExtractedWord[] {
    const term = searchTerm.toLowerCase();
    return this.wordPositions.filter(word =>
      word.text.toLowerCase().includes(term)
    );
  }

  /**
   * Get words by page
   */
  getWordsByPage(pageNumber: number): ExtractedWord[] {
    return this.wordPositions.filter(w => w.pageNumber === pageNumber);
  }

  /**
   * Get all extracted words
   */
  getAllWords(): ExtractedWord[] {
    return this.wordPositions;
  }

  /**
   * Extract specific text range
   */
  getTextRange(startIndex: number, endIndex: number): string {
    return this.allText.substring(startIndex, endIndex);
  }

  /**
   * Get word at character index
   */
  getWordAtIndex(charIndex: number): ExtractedWord | undefined {
    return this.wordPositions.find(
      word => word.charIndex <= charIndex && charIndex < word.charIndex + word.text.length
    );
  }

  /**
   * Get text around a word (for context)
   */
  getContextAroundWord(wordIndex: number, wordsAround: number = 5): string {
    const word = this.wordPositions[wordIndex];
    if (!word) return '';

    const startIdx = Math.max(0, wordIndex - wordsAround);
    const endIdx = Math.min(this.wordPositions.length, wordIndex + wordsAround + 1);

    return this.wordPositions
      .slice(startIdx, endIdx)
      .map(w => w.text)
      .join(' ');
  }

  /**
   * Clear all data
   */
  clear(): void {
    this.pdf = null;
    this.pages = [];
    this.allText = '';
    this.wordPositions = [];
  }
}

// Export singleton instance
export default new PDFService();
