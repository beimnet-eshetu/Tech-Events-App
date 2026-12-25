import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="state">
      <p className="error-code">404</p>
      <h1>Page Not Found</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <button type="button" className="button" onClick={() => navigate('/')}>
        Return to events
      </button>
    </div>
  );
}
