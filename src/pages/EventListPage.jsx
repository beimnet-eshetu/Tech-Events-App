import { Link } from 'react-router-dom';
import ErrorAlert from '../components/ErrorAlert.jsx';
import EventCard from '../components/EventCard.jsx';
import Spinner from '../components/Spinner.jsx';
import { useEvents } from '../context/useEvents.js';

export default function EventListPage() {
  const { events, status, error, retry } = useEvents();

  return (
    <>
      <header className="page-header">
        <h1>Upcoming Tech Events</h1>
        <p>Hackathons, bootcamps, panels and workshops for university tech students.</p>
      </header>

      {status === 'loading' && <Spinner label="Loading events…" />}

      {status === 'error' && <ErrorAlert message={error} onRetry={retry} />}

      {status === 'success' && events.length === 0 && (
        <div className="state">
          <h2>No events yet</h2>
          <p>Be the first to publish one for your club or community.</p>
          <Link to="/create" className="button">
            Create an event
          </Link>
        </div>
      )}

      {/* Also shown after a failed fetch, so events you created stay visible. */}
      {status !== 'loading' && events.length > 0 && (
        <ul className="event-grid">
          {events.map((event) => (
            <li key={event.id}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
