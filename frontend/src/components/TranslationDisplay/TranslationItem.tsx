import { memo, useMemo, useState, useEffect } from 'react';

interface TranslationItemProps {
  id: string;
  original: string;
  translated: string;
  timestamp: number;
  status: 'success' | 'error';
}

export const TranslationItem = memo(({ original, translated, timestamp, status }: TranslationItemProps) => {
  const [now, setNow] = useState(Date.now());

  // I personally don't like to keep track of time in frontend, instead of backend.
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedTime = useMemo(() => {
    const diff = Math.floor((now - timestamp) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return new Date(timestamp).toLocaleTimeString();
  }, [now, timestamp]);

  return (
    <div className="translation-item">
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs text-gray-400">{formattedTime}</span>
        <span className={status === 'success' ? 'badge-success' : 'badge-error'}>
          {status}
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs text-gray-400 mb-1">Original</p>
          <p className="text-base text-gray-200">{original}</p>
        </div>

        <div className="border-t border-white/10 pt-3">
          <p className="text-xs text-purple-400 mb-1">Translation</p>
          <p className="text-lg font-semibold text-white">{translated}</p>
        </div>
      </div>
    </div>
  );
});

TranslationItem.displayName = 'TranslationItem';