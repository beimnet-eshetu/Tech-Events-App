/**
 * A label, a control and the inline error shown directly beneath it.
 * `children` is a function that receives the props the control needs.
 */
export default function FormField({ name, label, error, children }) {
  const errorId = `${name}-error`;

  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label htmlFor={name}>{label}</label>
      {children({
        id: name,
        name,
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
