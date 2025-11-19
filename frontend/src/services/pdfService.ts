/**
 * PDF Service
 * Handles PDF loading and page rendering using react-native-pdf
 * Note: Text extraction is handled at the UI component level with react-native-pdf
 */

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
  charIndex: number;
  lineIndex: number;
  wordIndex: number;
}

class PDFService {
  private pdfPath: string = '';
  private pageCount: number = 0;
  private allText: string = '';
  private wordPositions: ExtractedWord[] = [];

  /**
   * Load a PDF from URL
   * react-native-pdf handles the actual PDF rendering
   */
  async loadPDF(url: string): Promise<void> {
    try {
      this.pdfPath = url;
      // PDF will be rendered by react-native-pdf component
      // Text extraction happens at render time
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
      this.pdfPath = `file://${filePath}`;
    } catch (error) {
      console.error('Error loading PDF from file:', error);
      throw new Error('Failed to load PDF file');
    }
  }

  /**
   * Get PDF path for react-native-pdf component
   */
  getPDFPath(): string {
    return this.pdfPath;
  }

  /**
   * Set page count (called from PDF component)
   */
  setPageCount(count: number): void {
    this.pageCount = count;
  }

  /**
   * Get all pages (basic info only)
   */
  getPages(): PDFPage[] {
    // Return empty array - actual pages handled by react-native-pdf
    return [];
  }

  /**
   * Get a specific page
   */
  getPage(): PDFPage | undefined {
    return undefined;
  }

  /**
   * Get all text
   */
  getAllText(): string {
    return this.allText;
  }

  /**
   * Set all text (called from UI when text is extracted)
   */
  setAllText(text: string): void {
    this.allText = text;
    this.extractWordPositions();
  }

  /**
   * Get page count
   */
  getPageCount(): number {
    return this.pageCount;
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
   * Extract word positions for highlighting
   */
  private extractWordPositions(): void {
    this.wordPositions = [];

    let charIndex = 0;
    const lines = this.allText.split('\n');

    lines.forEach((line, lineIndex) => {
      const words = line.split(/\s+/).filter(w => w.length > 0);

      words.forEach((word, wordIndex) => {
        this.wordPositions.push({
          text: word,
          pageNumber: 1, // Will be updated by component
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          charIndex,
          lineIndex,
          wordIndex,
        });

        charIndex += word.length + 1;
      });
    });
  }

  /**
   * Clear all data
   */
  clear(): void {
    this.pdfPath = '';
    this.pageCount = 0;
    this.allText = '';
    this.wordPositions = [];
  }
}

// Export singleton instance
export default new PDFService();
