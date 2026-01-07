/**
 * Socket event types for type-safe event handling
 * Defines the contract between client and server
 */

// Audio chunk data structure
export interface AudioChunkData {
  audioBlob: Blob;
  timestamp: number;
}

// Translation result structure
export interface TranslationResult {
  id: string;
  original: string;
  translated: string;
  timestamp: number;
}

// Translation error structure
export interface TranslationError {
  message: string;
  code?: string;
}

// Socket event map for type-safe emit/on
export interface ServerToClientEvents {
  'translation:result': (data: TranslationResult) => void;
  'translation:error': (error: TranslationError) => void;
}

export interface ClientToServerEvents {
  'recording:start': () => void;
  'recording:stop': () => void;
  'audio:chunk': (data: any) => void; // Any because Blob doesn't serialize over socket
}

export interface InterServerEvents {
  ping: () => void;
}

export interface SocketData {
  userId?: string;
  sessionId?: string;
}
