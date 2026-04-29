import { createContext, useContext, useState, useCallback } from 'react';

const ApiContext = createContext();

export function ApiProvider({ children }) {
  const [status, setStatus] = useState({ mode: 'checking', note: '' });
  const [isLoading, setIsLoading] = useState(false);

  const apiFetch = useCallback(async (path, options = {}) => {
    const controller = new AbortController();
    const timeoutMs = options.timeoutMs || 30000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'https://trafficspring.onrender.com'}${path}`, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || 'API error');
      }

      return response.status === 204 ? null : await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Request timeout - server waking up?');
      }
      throw error;
    }
  }, []);

  const updateStatus = useCallback((newStatus) => {
    setStatus(prev => ({ ...prev, ...newStatus }));
  }, []);

  return (
    <ApiContext.Provider value={{ apiFetch, status, updateStatus, isLoading, setIsLoading }}>
      {children}
    </ApiContext.Provider>
  );
}

export const useApi = () => {
  const context = useContext(ApiContext);
  if (!context) throw new Error('useApi must be used within ApiProvider');
  return context;
};

