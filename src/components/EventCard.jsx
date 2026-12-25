import { Link } from 'react-router-dom';
import { formatDate } from '../utils/date.js';
import CategoryBadge from './CategoryBadge.jsx';

export default function EventCard({ event }) {
  return (
    <Link to={`/events/${event.id}`} className="card event-card">
      <CategoryBadge category={event.category} />
      <h2>{event.title}</h2>
      <dl className="event-meta">
        <div>
          <dt>Date</dt>
          <dd>{formatDate(event.date)}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{event.location}</dd>
        </div>
      </dl>
      <p className="event-summary">{event.summary}</p>
      <span className="card-cta" aria-hidden="true">
        View details →
      </span>
    </Link>
  );
}
