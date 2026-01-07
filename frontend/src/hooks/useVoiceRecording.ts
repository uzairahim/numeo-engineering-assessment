import { useState, useCallback, useRef, useEffect } from 'react';
import { socketService } from '../services/socketService';
import { useTranslationStore, selectSetRecording, selectSetRecordingDuration } from '../store/translationStore';

interface UseVoiceRecordingReturn {
  isRecording: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  error: string | null;
  duration: number;
}

export const useVoiceRecording = (): UseVoiceRecordingReturn => {
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);

  const setRecording = useTranslationStore(selectSetRecording);
  const setStoreDuration = useTranslationStore(selectSetRecordingDuration);
  const isRecording = useTranslationStore((state) => state.isRecording);

  const startTimer = useCallback(() => {
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      setDuration(elapsed);
      setStoreDuration(elapsed);
    }, 1000);
  }, [setStoreDuration]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setDuration(0);
    setStoreDuration(0);
  }, [setStoreDuration]);

  const startRecording = useCallback(async () => {
    try {
      setError(null);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus',
      });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0 && socketService.isConnected) {
          socketService.emitAudioChunk({
            audioBlob: event.data,
            timestamp: Date.now(),
          });
        }
      };

      mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        setError('Recording error occurred');
        stopRecording();
      };

      mediaRecorder.start(3000);
      mediaRecorderRef.current = mediaRecorder;
      setRecording(true);
      socketService.emitRecordingStart();
      startTimer();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to access microphone';
      setError(errorMessage);
      console.error('Error starting recording:', err);
    }
  }, [setRecording, startTimer]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    mediaRecorderRef.current = null;
    setRecording(false);
    socketService.emitRecordingStop();
    stopTimer();
  }, [setRecording, stopTimer]);

  useEffect(() => {
    return () => {
      stopRecording();
    };
  }, [stopRecording]);

  return {
    isRecording,
    startRecording,
    stopRecording,
    error,
    duration,
  };
};