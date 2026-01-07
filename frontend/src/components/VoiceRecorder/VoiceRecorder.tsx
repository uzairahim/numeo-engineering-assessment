import { memo, useCallback } from 'react';
import { useVoiceRecording } from '../../hooks/useVoiceRecording';
import { useTranslationStore, selectConnectionStatus } from '../../store/translationStore';

export const VoiceRecorder = memo(() => {
  const { isRecording, startRecording, stopRecording, error, duration } = useVoiceRecording();
  const connectionStatus = useTranslationStore(selectConnectionStatus);
  const isConnected = connectionStatus === 'connected';

  const handleToggleRecording = useCallback(() => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  }, [isRecording, startRecording, stopRecording]);

  const formatDuration = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  return (
    <div className="card flex flex-col items-center gap-6">
      <h2 className="text-2xl font-bold">Voice Recording</h2>

      {error && (
        <div className="w-full badge-error p-4 rounded-xl">
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="relative">
        <button
          onClick={handleToggleRecording}
          disabled={!isConnected}
          className={`
            w-24 h-24 rounded-full font-bold text-lg transition-all duration-300
            ${isRecording
              ? 'bg-red-600 hover:bg-red-700 shadow-2xl shadow-red-500/50'
              : 'btn-primary'
            }
            ${isRecording ? 'recording-pulse' : ''}
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          aria-label={isRecording ? 'Stop recording' : 'Start recording'}
        >
          {isRecording ? (
            <svg className="w-8 h-8 mx-auto" fill="currentColor" viewBox="0 0 24 24">
              <rect x="7" y="7" width="10" height="10" rx="2" />
            </svg>
          ) : (
            <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
            </svg>
          )}
        </button>
      </div>

      <div className="text-center">
        <p className="text-sm text-gray-400 mb-1">
          {isRecording ? 'Recording...' : 'Click to start recording'}
        </p>
        {isRecording && (
          <p className="text-2xl font-mono font-bold text-purple-400">
            {formatDuration(duration)}
          </p>
        )}
        {!isConnected && (
          <p className="text-sm text-red-400 mt-2">
            Waiting for connection...
          </p>
        )}
      </div>
    </div>
  );
});

VoiceRecorder.displayName = 'VoiceRecorder';