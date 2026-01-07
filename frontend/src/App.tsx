import { memo } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { ConnectionStatus } from './components/ConnectionStatus/ConnectionStatus';
import { VoiceRecorder } from './components/VoiceRecorder/VoiceRecorder';
import { TranslationDisplay } from './components/TranslationDisplay/TranslationDisplay';

const App = memo(() => {
  useWebSocket();

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                Voice Translation
              </h1>
              <p className="text-gray-400">Real-time voice-to-text translation</p>
            </div>
            <ConnectionStatus />
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <VoiceRecorder />
          </div>

          <div>
            <TranslationDisplay />
          </div>
        </main>
      </div>
    </div>
  );
});

App.displayName = 'App';

export default App;