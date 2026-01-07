import { memo, useEffect, useRef, useCallback } from 'react';
import { useTranslationStore, selectTranslations, selectClearTranslations } from '../../store/translationStore';
import { TranslationItem } from './TranslationItem';

export const TranslationDisplay = memo(() => {
  const translations = useTranslationStore(selectTranslations);
  const clearTranslations = useTranslationStore(selectClearTranslations);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleClear = useCallback(() => {
    clearTranslations();
  }, [clearTranslations]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [translations]);

  return (
    <div className="card flex flex-col h-[600px]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Translations</h2>
        {translations.length > 0 && (
          <button
            onClick={handleClear}
            className="btn-secondary text-sm px-4 py-2"
            aria-label="Clear all translations"
          >
            Clear All
          </button>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent"
      >
        {translations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <svg
              className="w-16 h-16 text-gray-600 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
            <p className="text-gray-400">No translations yet</p>
            <p className="text-sm text-gray-500 mt-1">Start recording to see translations appear here</p>
          </div>
        ) : (
          translations.map((translation) => (
            <TranslationItem key={translation.id} {...translation} />
          ))
        )}
      </div>
    </div>
  );
});

TranslationDisplay.displayName = 'TranslationDisplay';