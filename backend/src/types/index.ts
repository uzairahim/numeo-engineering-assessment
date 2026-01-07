/**
 * General application types
 */

// Environment configuration
export interface EnvConfig {
  port: number;
  nodeEnv: 'development' | 'production' | 'test';
  frontendUrl: string;
  openaiApiKey?: string;
  useMockAi: boolean;
}

// Translation service interface
export interface ITranslationService {
  translate(text: string, targetLang: string): Promise<string>;
}

// Supported languages
export type SupportedLanguage = 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'zh' | 'ja' | 'ko';

// Translation request
export interface TranslationRequest {
  originalText: string;
  targetLanguage: SupportedLanguage;
  sourceLanguage?: SupportedLanguage;
}