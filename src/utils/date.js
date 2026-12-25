/**
 * Turns "YYYY-MM-DD" into a local Date, or null if it is not a real date.
 * (new Date("2027-01-15") is read as UTC and can display as Jan 14.)
 */
export function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);
  const isReal =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;

  return isReal ? date : null;
}

export function formatDate(value) {
  const date = parseDate(value);
  if (!date) return value;

  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
