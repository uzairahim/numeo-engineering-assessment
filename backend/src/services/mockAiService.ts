/**
 * Mocking AI Translation Service
 */

import { ITranslationService, SupportedLanguage } from '../types';

const mockTranslations: Record<string, Record<SupportedLanguage, string>> = {
  'hello': {
    en: 'hello',
    es: 'hola',
    fr: 'bonjour',
    de: 'hallo',
    it: 'ciao',
    pt: 'olá',
    zh: '你好',
    ja: 'こんにちは',
    ko: '안녕하세요',
  },
  'how are you': {
    en: 'how are you',
    es: '¿cómo estás?',
    fr: 'comment allez-vous?',
    de: 'wie geht es dir?',
    it: 'come stai?',
    pt: 'como você está?',
    zh: '你好吗?',
    ja: 'お元気ですか?',
    ko: '어떻게 지내세요?',
  },
  'thank you': {
    en: 'thank you',
    es: 'gracias',
    fr: 'merci',
    de: 'danke',
    it: 'grazie',
    pt: 'obrigado',
    zh: '谢谢',
    ja: 'ありがとう',
    ko: '감사합니다',
  },
  'goodbye': {
    en: 'goodbye',
    es: 'adiós',
    fr: 'au revoir',
    de: 'auf wiedersehen',
    it: 'arrivederci',
    pt: 'tchau',
    zh: '再见',
    ja: 'さようなら',
    ko: '안녕히 가세요',
  },
};

export class MockAiService implements ITranslationService {
  /**
   * Simulate translation with realistic delay
   * @param text - Text to translate
   * @param targetLang - Target language code
   * @returns Translated text
   */
  async translate(text: string, targetLang: string): Promise<string> {
    // Simulate network delay (500ms - 1500ms)
    const delay = Math.random() * 1000 + 500;
    await this.sleep(delay);

    const normalizedText = text.toLowerCase().trim();

    if (mockTranslations[normalizedText]) {
      const lang = targetLang as SupportedLanguage;
      return mockTranslations[normalizedText][lang] || mockTranslations[normalizedText]['es'];
    }

    return `[${targetLang.toUpperCase()}] ${text}`;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const mockAiService = new MockAiService();