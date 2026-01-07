import { io, Socket } from 'socket.io-client';
import type { TranslationResult, TranslationError, AudioChunkData } from '../types/socket';

type EventCallback<T> = (data: T) => void;

class SocketService {
  private socket: Socket | null = null;
  private readonly url: string;

  constructor() {
    this.url = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';
  }

  connect(): Socket {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(this.url, {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    });

    return this.socket;
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
  }

  emitRecordingStart(): void {
    this.socket?.emit('recording:start');
  }

  emitRecordingStop(): void {
    this.socket?.emit('recording:stop');
  }

  emitAudioChunk(data: AudioChunkData): void {
    this.socket?.emit('audio:chunk', data);
  }

  onTranslationResult(callback: EventCallback<TranslationResult>): void {
    this.socket?.on('translation:result', callback);
  }

  onTranslationError(callback: EventCallback<TranslationError>): void {
    this.socket?.on('translation:error', callback);
  }

  onConnect(callback: () => void): void {
    this.socket?.on('connect', callback);
  }

  onDisconnect(callback: () => void): void {
    this.socket?.on('disconnect', callback);
  }

  offTranslationResult(callback?: EventCallback<TranslationResult>): void {
    this.socket?.off('translation:result', callback);
  }

  offTranslationError(callback?: EventCallback<TranslationError>): void {
    this.socket?.off('translation:error', callback);
  }

  offConnect(callback?: () => void): void {
    this.socket?.off('connect', callback);
  }

  offDisconnect(callback?: () => void): void {
    this.socket?.off('disconnect', callback);
  }

  get isConnected(): boolean {
    return this.socket?.connected ?? false;
  }
}

export const socketService = new SocketService();