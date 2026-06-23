import React, { useMemo } from "react";
import { Search } from "lucide-react";
import SortHeader from "./SortHeader";
import "./BatchTable.css";

const BatchTable = ({
  records,
  totalRecords,
  searchTerm,
  setSearchTerm,
  sortConfig,
  handleSort,
}) => {
  const sortedRecords = useMemo(() => {
    if (!sortConfig.key) return records;

    const sorted = [...records].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (
        typeof aValue === "number" &&
        typeof bValue === "number"
      ) {
        return sortConfig.direction === "asc"
          ? aValue - bValue
          : bValue - aValue;
      }

      return sortConfig.direction === "asc"
        ? String(aValue).localeCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });

    return sorted;
  }, [records, sortConfig]);

  return (
    <div className="table-card">
      <div className="table-header-section">
        <h3>Batch Records</h3>

        <span>
          {sortedRecords.length} of {totalRecords} Records
        </span>
      </div>

      <div className="search-box">
        <Search
          size={16}
          className="search-icon"
        />

        <input
          type="text"
          placeholder="Search batch, material, process, machine or reason..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <SortHeader
                label="Batch"
                sortKey="id"
                currentKey={sortConfig.key}
                direction={sortConfig.direction}
                onSort={handleSort}
              />

              <SortHeader
                label="Material"
                sortKey="material"
                currentKey={sortConfig.key}
                direction={sortConfig.direction}
                onSort={handleSort}
              />

              <SortHeader
                label="Process"
                sortKey="process"
                currentKey={sortConfig.key}
                direction={sortConfig.direction}
                onSort={handleSort}
              />

              <SortHeader
                label="Machine"
                sortKey="machine"
                currentKey={sortConfig.key}
                direction={sortConfig.direction}
                onSort={handleSort}
              />

              <SortHeader
                label="Input"
                sortKey="input"
                align="right"
                currentKey={sortConfig.key}
                direction={sortConfig.direction}
                onSort={handleSort}
              />

              <SortHeader
                label="Rejected"
                sortKey="rejected"
                align="right"
                currentKey={sortConfig.key}
                direction={sortConfig.direction}
                onSort={handleSort}
              />

              <SortHeader
                label="Reject %"
                sortKey="rejPct"
                align="right"
                currentKey={sortConfig.key}
                direction={sortConfig.direction}
                onSort={handleSort}
              />

              <th className="table-header">
                Reason
              </th>
            </tr>
          </thead>

          <tbody>
            {sortedRecords.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="empty-row"
                >
                  No records found.
                </td>
              </tr>
            )}

            {sortedRecords.map((record, index) => (
                              <tr key={record.id}>

                <td>{record.id}</td>

                <td>{record.material}</td>

                <td>{record.process}</td>

                <td>{record.machine}</td>

                <td className="number-cell">
                  {record.input}
                </td>

                <td className="number-cell rejected-cell">
                  {record.rejected}
                </td>

                <td className="number-cell">

                  <span
                    className={`reject-badge ${
                      record.rejPct >= 7
                        ? "high"
                        : record.rejPct >= 5
                        ? "medium"
                        : "low"
                    }`}
                  >
                    {record.rejPct.toFixed(1)}%
                  </span>

                </td>

                <td>{record.reason}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
};

export default BatchTable;