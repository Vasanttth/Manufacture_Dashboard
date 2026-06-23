import React from "react";
import {
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";

const SortHeader = ({
  label,
  sortKey,
  currentKey,
  direction,
  onSort,
  align = "left",
}) => {
  const isActive = currentKey === sortKey;

  const renderIcon = () => {
    if (!isActive) {
      return (
        <ArrowUpDown
          size={14}
          className="sort-icon inactive"
        />
      );
    }

    return direction === "asc" ? (
      <ArrowUp
        size={14}
        className="sort-icon active"
      />
    ) : (
      <ArrowDown
        size={14}
        className="sort-icon active"
      />
    );
  };

  return (
    <th
      className={`table-header ${
        align === "right"
          ? "align-right"
          : ""
      }`}
      onClick={() => onSort(sortKey)}
    >
      <div
        className={`header-content ${
          align === "right"
            ? "right"
            : ""
        }`}
      >
        <span>{label}</span>

        {renderIcon()}
      </div>
    </th>
  );
};

export default SortHeader;