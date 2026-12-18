import React from 'react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert" className="error-box">
      <p>Something went wrong: {message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
