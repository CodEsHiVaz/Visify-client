// Small shared UI bits.

export function Loader({ label }) {
  return (
    <div className="loader">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  )
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="errorbox">
      <p>⚠️ {message}</p>
      {onRetry && (
        <button className="btn ghost" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}
