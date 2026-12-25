import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchEvents } from '../api/eventsApi.js';
import { loadCreatedEvents, saveCreatedEvents } from '../utils/storage.js';
import { EventsContext } from './EventsContext.js';

export default function EventsProvider({ children }) {
  const [apiEvents, setApiEvents] = useState([]);
  const [createdEvents, setCreatedEvents] = useState(loadCreatedEvents);
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'success'
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  // Load the seed events on first render, and again on every retry.
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await fetchEvents(controller.signal);
        if (controller.signal.aborted) return;
        setApiEvents(data);
        setStatus('success');
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err.message);
        setStatus('error');
      }
    }

    load();
    return () => controller.abort();
  }, [reloadKey]);

  // Keep user-created events so their detail pages survive a refresh.
  useEffect(() => {
    saveCreatedEvents(createdEvents);
  }, [createdEvents]);

  const retry = useCallback(() => {
    setStatus('loading');
    setError('');
    setReloadKey((key) => key + 1);
  }, []);

  const addEvent = useCallback((eventData) => {
    // Not crypto.randomUUID(): it is unavailable over plain http on a LAN IP.
    const id = `user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    setCreatedEvents((previous) => [...previous, { ...eventData, id }]);
  }, []);

  const events = useMemo(
    () => [...apiEvents, ...createdEvents].sort((a, b) => a.date.localeCompare(b.date)),
    [apiEvents, createdEvents],
  );

  const value = useMemo(
    () => ({ events, status, error, retry, addEvent }),
    [events, status, error, retry, addEvent],
  );

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}
