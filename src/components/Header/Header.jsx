import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Factory,
} from "lucide-react";

import "./Header.css";

const Header = ({
  selectedDateISO,
  selectedDateObj,
  formatDateLabel,
  shiftDate,
  setSelectedDateISO,
}) => {
  const openDatePicker = () => {
    const input = document.getElementById("dashboard-date");

    if (!input) return;

    if (input.showPicker) {
      input.showPicker();
    } else {
      input.click();
    }
  };

  return (
    <header className="dashboard-header">

      {/* Left Side */}

      <div className="header-left">

        <div className="logo-box">
          <Factory size={22} />
        </div>

        <div>

          <h1 className="dashboard-title">
            Manufacturing Quality Dashboard
          </h1>

          <p className="dashboard-subtitle">
            Live Production Overview
          </p>

        </div>

      </div>

      {/* Right Side */}

      <div className="date-switcher">

        <button
          onClick={() => shiftDate(-1)}
          className="nav-btn"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="selected-date">
          {formatDateLabel(selectedDateObj)}
        </span>

        <input
          id="dashboard-date"
          type="date"
          value={selectedDateISO}
          onChange={(e) =>
            setSelectedDateISO(e.target.value)
          }
          className="hidden-date-input"
        />

        <button
          onClick={openDatePicker}
          className="change-btn"
        >
          Change
        </button>

        <button
          onClick={() => shiftDate(1)}
          className="nav-btn"
        >
          <ChevronRight size={18} />
        </button>

      </div>

    </header>
  );
};

export default Header;