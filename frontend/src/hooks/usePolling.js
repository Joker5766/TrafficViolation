import { useEffect, useRef, useCallback } from 'react';
import { useApi } from '../context/ApiContext';

export function usePolling(intervalMs = 15000, enabled = true) {
  const { apiFetch, updateStatus } = useApi();
  const intervalRef = useRef();

  const startPolling = useCallback(() => {
    if (intervalRef.current) return;
    
    intervalRef.current = setInterval(async () => {
      try {
        await apiFetch('/actuator/health', { timeoutMs: 45000 });
        updateStatus({ mode: 'live', note: 'API responsive' });
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      } catch {
        updateStatus({ mode: 'sleeping', note: 'Retrying...' });
      }
    }, intervalMs);
  }, [apiFetch, updateStatus, intervalMs]);

  const stopPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (enabled) {
      startPolling();
    }
    return stopPolling;
  }, [enabled, startPolling, stopPolling]);

  return { startPolling, stopPolling };
}

