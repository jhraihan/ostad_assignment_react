import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div className="error-fallback-card" role="alert">
      <div className="error-icon-wrapper">
        <AlertTriangle className="error-icon" size={36} />
      </div>
      <h3 className="error-title">Something went wrong.</h3>
      <p className="error-instruction">Please reload the application.</p>
      {error && (
        <details className="error-details">
          <summary>View Technical Details</summary>
          <pre>{error.message || String(error)}</pre>
        </details>
      )}
      <div className="error-actions">
        {resetErrorBoundary && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={resetErrorBoundary}
          >
            <RotateCcw size={16} />
            Try Again
          </button>
        )}
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => window.location.reload()}
        >
          Reload Page
        </button>
      </div>
    </div>
  );
};

export default ErrorFallback;
