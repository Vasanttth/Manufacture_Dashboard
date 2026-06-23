import React from "react";
import "./KpiCard.css";

const KpiCard = ({
  label,
  value,
  valueClassName = "",
  sub,
  subClassName = "",
  onSubClick,
}) => {
  return (
    <div className="kpi-card">
      <span className="kpi-label">
        {label}
      </span>

      <h2 className={`kpi-value ${valueClassName}`}>
        {value}
      </h2>

      {sub &&
        (onSubClick ? (
          <button
            className={`kpi-link ${subClassName}`}
            onClick={onSubClick}
          >
            {sub}
          </button>
        ) : (
          <span className={`kpi-sub ${subClassName}`}>
            {sub}
          </span>
        ))}
    </div>
  );
};

export default KpiCard;