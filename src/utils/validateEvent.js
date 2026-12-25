import { parseDate } from './date.js';

/** Returns an object with one message per invalid field. */
export function validateEvent(values) {
  const errors = {};
  const title = values.title.trim();
  const description = values.description.trim();

  if (!title) errors.title = 'Event title is required.';
  else if (title.length < 5) errors.title = 'Title must be at least 5 characters.';

  if (!values.category) errors.category = 'Please choose a category.';

  const date = parseDate(values.date);
  if (!values.date) errors.date = 'Please enter a complete, valid date.';
  else if (!date || date.getFullYear() < 2000 || date.getFullYear() > 2100) {
    errors.date = 'Enter a valid date between 2000 and 2100.';
  }

  if (!values.location.trim()) errors.location = 'Location is required.';
  if (!values.organizer.trim()) errors.organizer = 'Organizer is required.';

  if (!description) errors.description = 'Description is required.';
  else if (description.length < 20) {
    errors.description = `Description must be at least 20 characters (${description.length}/20).`;
  }

  return errors;
}
