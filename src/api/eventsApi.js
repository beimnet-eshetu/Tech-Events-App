import { seedEvents } from '../data/seedEvents.js';

const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=6';

/**
 * Fetches six placeholder posts and maps each one onto a tech event.
 * The post supplies the ID; the seed data supplies the readable content.
 *
 * To preview the other UI states, open the app with ?demo=error or ?demo=empty
 */
export async function fetchEvents(signal) {
  const demo = new URLSearchParams(window.location.search).get('demo');
  if (demo === 'error') throw new Error('Simulated network failure (demo mode).');
  if (demo === 'empty') return [];

  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`The server responded with status ${response.status}.`);
  }

  const posts = await response.json();
  return posts.slice(0, seedEvents.length).map((post, index) => ({
    ...seedEvents[index],
    id: String(post.id),
  }));
}
