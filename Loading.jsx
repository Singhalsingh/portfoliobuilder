import React from "react";

function Loading({ message = "Loading..." }) {
  return (
    <div className="loading-container" role="status" aria-live="polite">
      <div className="loading-spinner"></div>
      <h3>{message}</h3>
      <p>Please wait a moment.</p>
    </div>
  );
}

export default Loading;