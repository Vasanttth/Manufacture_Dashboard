import React from "react";
import "./ProcessHealthCard.css";

const ProcessHealthCard = ({
  name,
  pct,
  rejected,
  status,
}) => {
  return (
    <div className="process-card">

      <h3 className="process-name">
        {name}
      </h3>

      <div className="process-percent">
        {pct.toFixed(1)}%
      </div>

      <div className="process-rejected">
        {rejected} Rejected
      </div>

      <span
        className={`status-badge ${status.className}`}
      >
        {status.label}
      </span>

    </div>
  );
};

export default ProcessHealthCard;