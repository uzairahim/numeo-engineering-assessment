import { create } from 'zustand';
import type { TranslationResult, ConnectionStatus } from '../types/socket';

interface Translation extends TranslationResult {
  status: 'success' | 'error';
}

interface TranslationState {
  translations: Translation[];
  isRecording: boolean;
  connectionStatus: ConnectionStatus;
  recordingDuration: number;
}

interface TranslationActions {
  addTranslation: (translation: TranslationResult) => void;
  clearTranslations: () => void;
  setRecording: (isRecording: boolean) => void;
  setConnectionStatus: (status: ConnectionStatus) => void;
  setRecordingDuration: (duration: number) => void;
}

export type TranslationStore = TranslationState & TranslationActions;

export const useTranslationStore = create<TranslationStore>((set) => ({
  translations: [],
  isRecording: false,
  connectionStatus: 'disconnected',
  recordingDuration: 0,

  addTranslation: (translation) =>
    set((state) => ({
      translations: [
        ...state.translations,
        { ...translation, status: 'success' as const },
      ],
    })),

  clearTranslations: () => set({ translations: [] }),

  setRecording: (isRecording) => set({ isRecording }),

  setConnectionStatus: (connectionStatus) => set({ connectionStatus }),

  setRecordingDuration: (recordingDuration) => set({ recordingDuration }),
}));

export const selectTranslations = (state: TranslationStore) => state.translations;
export const selectIsRecording = (state: TranslationStore) => state.isRecording;
export const selectConnectionStatus = (state: TranslationStore) => state.connectionStatus;
export const selectRecordingDuration = (state: TranslationStore) => state.recordingDuration;
export const selectAddTranslation = (state: TranslationStore) => state.addTranslation;
export const selectClearTranslations = (state: TranslationStore) => state.clearTranslations;
export const selectSetRecording = (state: TranslationStore) => state.setRecording;
export const selectSetConnectionStatus = (state: TranslationStore) => state.setConnectionStatus;
export const selectSetRecordingDuration = (state: TranslationStore) => state.setRecordingDuration;