const STORAGE_KEY = 'campus-tech-events:created';

export function loadCreatedEvents() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.filter((event) => event?.id && typeof event.date === 'string');
  } catch {
    return [];
  }
}

export function saveCreatedEvents(events) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    // Storage blocked or full: events still live in React state for this visit.
  }
}
