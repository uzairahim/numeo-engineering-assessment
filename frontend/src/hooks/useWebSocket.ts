import { useEffect, useCallback } from 'react';
import { socketService } from '../services/socketService';
import { useTranslationStore, selectAddTranslation, selectSetConnectionStatus } from '../store/translationStore';
import type { TranslationResult, TranslationError } from '../types/socket';

export const useWebSocket = () => {
  const addTranslation = useTranslationStore(selectAddTranslation);
  const setConnectionStatus = useTranslationStore(selectSetConnectionStatus);

  const handleTranslationResult = useCallback((data: TranslationResult) => {
    addTranslation(data);
  }, [addTranslation]);

  const handleTranslationError = useCallback((error: TranslationError) => {
    console.error('Translation error:', error);
  }, []);

  const handleConnect = useCallback(() => {
    setConnectionStatus('connected');
    console.log('Connected to server');
  }, [setConnectionStatus]);

  const handleDisconnect = useCallback(() => {
    setConnectionStatus('disconnected');
    console.log('Disconnected from server');
  }, [setConnectionStatus]);

  useEffect(() => {
    setConnectionStatus('connecting');

    socketService.connect();

    socketService.onConnect(handleConnect);
    socketService.onDisconnect(handleDisconnect);
    socketService.onTranslationResult(handleTranslationResult);
    socketService.onTranslationError(handleTranslationError);

    return () => {
      socketService.offConnect(handleConnect);
      socketService.offDisconnect(handleDisconnect);
      socketService.offTranslationResult(handleTranslationResult);
      socketService.offTranslationError(handleTranslationError);
      socketService.disconnect();
    };
  }, [handleConnect, handleDisconnect, handleTranslationResult, handleTranslationError, setConnectionStatus]);
};