export interface TranslationResult {
  id: string;
  original: string;
  translated: string;
  timestamp: number;
}

export interface TranslationError {
  message: string;
  code?: string;
}

export type ConnectionStatus = 'connected' | 'disconnected' | 'connecting';

export interface AudioChunkData {
  audioBlob: Blob;
  timestamp: number;
}