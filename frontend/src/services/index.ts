/**
 * Services Index
 * Centralized export of all services
 */

export { default as pdfService } from './pdfService';
export type { PDFPage, ExtractedWord } from './pdfService';

export { default as claudeService } from './claudeService';
export { getWordExplanation, getWordsExplanations } from './claudeService';
