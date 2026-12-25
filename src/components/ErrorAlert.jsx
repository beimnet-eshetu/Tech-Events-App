export default function ErrorAlert({ message, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <h2>Couldn’t load events</h2>
      <p>{message}</p>
      <button type="button" className="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
