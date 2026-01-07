import { memo } from 'react';
import { useTranslationStore, selectConnectionStatus } from '../../store/translationStore';
import type { ConnectionStatus as Status } from '../../types/socket';

const statusConfig: Record<Status, { label: string; className: string }> = {
  connected: { label: 'Connected', className: 'status-connected' },
  disconnected: { label: 'Disconnected', className: 'status-disconnected' },
  connecting: { label: 'Connecting...', className: 'status-indicator bg-yellow-500' },
};

export const ConnectionStatus = memo(() => {
  const status = useTranslationStore(selectConnectionStatus);
  const config = statusConfig[status];

  return (
    <div className="flex items-center gap-2">
      <div className={config.className} />
      <span className="text-sm font-medium">{config.label}</span>
    </div>
  );
});

ConnectionStatus.displayName = 'ConnectionStatus';