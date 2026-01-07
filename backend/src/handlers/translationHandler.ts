import { Server, Socket } from 'socket.io';
import { mockAiService } from '../services/mockAiService';
import {
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData,
  TranslationResult,
  TranslationError,
} from '../types/socket';

type TypedServer = Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>;
type TypedSocket = Socket<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>;

export function setupTranslationHandlers(io: TypedServer, socket: TypedSocket): void {
  console.log(`Client connected: ${socket.id}`);

  socket.on('recording:start', () => {
    console.log(`Recording started by ${socket.id}`);
  });

  socket.on('audio:chunk', async (data: any) => {
    try {
      const mockOriginalText = generateMockSentence();
      const translated = await mockAiService.translate(mockOriginalText, 'es');

      const result: TranslationResult = {
        // This again, should be generated properly in a real scenario
        id: generateId(),
        original: mockOriginalText,
        translated,
        timestamp: Date.now(),
      };

      socket.emit('translation:result', result);
    } catch (error) {
      const errorResponse: TranslationError = {
        message: error instanceof Error ? error.message : 'Translation failed',
        code: 'TRANSLATION_ERROR',
      };
      socket.emit('translation:error', errorResponse);
    }
  });

  socket.on('recording:stop', () => {
    console.log(`Recording stopped by ${socket.id}`);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

const mockSentences = [
  'Hello',
  'How are you',
  'Thank you',
  'Goodbye',
  'Good morning',
  'Good evening',
  'Nice to meet you',
  'See you later',
];

function generateMockSentence(): string {
  return mockSentences[Math.floor(Math.random() * mockSentences.length)];
}