import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { useEvents } from '../context/useEvents.js';
import { CATEGORIES } from '../data/categories.js';
import { validateEvent } from '../utils/validateEvent.js';

const EMPTY_FORM = {
  title: '',
  category: '',
  date: '',
  location: '',
  organizer: '',
  description: '',
};

const SUMMARY_LENGTH = 140;

function summarize(text) {
  if (text.length <= SUMMARY_LENGTH) return text;
  return `${text.slice(0, SUMMARY_LENGTH).trimEnd()}…`;
}

export default function CreateEventPage() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  const errors = validateEvent(values);
  // Stay quiet until the user has left a field or tried to submit.
  const errorFor = (name) => (submitted || touched[name] ? errors[name] : undefined);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    const [firstInvalid] = Object.keys(errors);
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }

    const description = values.description.trim();
    addEvent({
      title: values.title.trim(),
      category: values.category,
      date: values.date,
      location: values.location.trim(),
      organizer: values.organizer.trim(),
      description,
      summary: summarize(description),
    });
    navigate('/');
  }

  const bind = (name) => ({ value: values[name], onChange: handleChange, onBlur: handleBlur });

  return (
    <div className="narrow">
      <header className="page-header">
        <h1>Create Event</h1>
        <p>Publish a new tech event for students. All fields are required.</p>
      </header>

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <FormField name="title" label="Event Title" error={errorFor('title')}>
          {(props) => (
            <input {...props} {...bind('title')} type="text" placeholder="e.g. Intro to Cloud Night" />
          )}
        </FormField>

        <div className="form-row">
          <FormField name="category" label="Category" error={errorFor('category')}>
            {(props) => (
              <select {...props} {...bind('category')}>
                <option value="">Select a category</option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <FormField name="date" label="Date" error={errorFor('date')}>
            {(props) => (
              <input {...props} {...bind('date')} type="date" min="2000-01-01" max="2100-12-31" />
            )}
          </FormField>
        </div>

        <FormField name="location" label="Location" error={errorFor('location')}>
          {(props) => (
            <input
              {...props}
              {...bind('location')}
              type="text"
              placeholder="e.g. Main Auditorium or Google Meet"
            />
          )}
        </FormField>

        <FormField name="organizer" label="Organizer" error={errorFor('organizer')}>
          {(props) => (
            <input {...props} {...bind('organizer')} type="text" placeholder="e.g. CSEC Dev Club" />
          )}
        </FormField>

        <FormField name="description" label="Description" error={errorFor('description')}>
          {(props) => (
            <textarea
              {...props}
              {...bind('description')}
              rows={5}
              placeholder="What will students learn or build? (at least 20 characters)"
            />
          )}
        </FormField>

        <button type="submit" className="button">
          Publish Event
        </button>
      </form>
    </div>
  );
}
