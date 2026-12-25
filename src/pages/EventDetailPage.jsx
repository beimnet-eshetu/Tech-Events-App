import { Link, useParams } from 'react-router-dom';
import CategoryBadge from '../components/CategoryBadge.jsx';
import ErrorAlert from '../components/ErrorAlert.jsx';
import Spinner from '../components/Spinner.jsx';
import { useEvents } from '../context/useEvents.js';
import { formatDate } from '../utils/date.js';

export default function EventDetailPage() {
  const { id } = useParams();
  const { events, status, error, retry } = useEvents();
  const event = events.find((item) => item.id === id);

  // On a direct visit or refresh the data may not have arrived yet,
  // so only report "not found" after loading has succeeded.
  if (!event) {
    if (status === 'loading') return <Spinner label="Loading event…" />;
    if (status === 'error') return <ErrorAlert message={error} onRetry={retry} />;

    return (
      <div className="state">
        <h1>Event Not Found</h1>
        <p>There is no event with the ID “{id}”.</p>
        <Link to="/" className="button">
          ← Back to events
        </Link>
      </div>
    );
  }

  const isLink = /^https?:\/\//i.test(event.location);

  return (
    <article className="card detail">
      <Link to="/" className="back-link">
        ← Back to events
      </Link>
      <CategoryBadge category={event.category} />
      <h1>{event.title}</h1>

      <dl className="detail-meta">
        <div>
          <dt>Date</dt>
          <dd>{formatDate(event.date)}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{event.time || 'To be announced'}</dd>
        </div>
        <div>
          <dt>Venue / Link</dt>
          <dd>
            {isLink ? (
              <a href={event.location} target="_blank" rel="noreferrer">
                {event.location}
              </a>
            ) : (
              event.location
            )}
          </dd>
        </div>
        <div>
          <dt>Organizer</dt>
          <dd>{event.organizer}</dd>
        </div>
      </dl>

      <h2>About this event</h2>
      <p className="description">{event.description}</p>
    </article>
  );
}
