import React, {
  useMemo,
  useRef,
  useState,
  useEffect,
} from "react";

import "./Dashboard.css";

import Header from "../components/Header/Header";
import KpiCard from "../components/KPI/KpiCard";
import ProcessHealthCard from "../components/ProcessHealth/ProcessHealthCard";
import ProcessChart from "../components/Charts/ProcessChart";
import PieChartCard from "../components/Charts/PieChartCard";
import TrendChart from "../components/Charts/TrendChart";
import BatchTable from "../components/BatchTable/BatchTable";

import { generateDataForDate } from "../data/dataGenerator";

import {
  toISODate,
  fromISODate,
  formatDateLabel,
  formatIndian,
} from "../utils/helpers";

const Dashboard = () => {

  const [selectedDateISO, setSelectedDateISO] = useState(
    toISODate(new Date())
  );

  const [searchTerm, setSearchTerm] = useState("");

  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const [showReasonsPopover, setShowReasonsPopover] =
    useState(false);

  const popoverRef = useRef(null);

  const data = useMemo(() => {
    return generateDataForDate(selectedDateISO);
  }, [selectedDateISO]);

  const filteredRecords = useMemo(() => {

    const query = searchTerm.toLowerCase();

    return data.batchRecords.filter((record) => {

      return (
        record.id.toLowerCase().includes(query) ||
        record.material.toLowerCase().includes(query) ||
        record.process.toLowerCase().includes(query) ||
        record.machine.toLowerCase().includes(query) ||
        record.reason.toLowerCase().includes(query)
      );

    });

  }, [searchTerm, data.batchRecords]);

  const handleSort = (key) => {

    setSortConfig((prev) => {

      if (
        prev.key === key &&
        prev.direction === "asc"
      ) {

        return {
          key,
          direction: "desc",
        };

      }

      return {
        key,
        direction: "asc",
      };

    });

  };

  const shiftDate = (days) => {

    const date = fromISODate(selectedDateISO);

    date.setDate(date.getDate() + days);

    setSelectedDateISO(toISODate(date));

  };

  useEffect(() => {

    const closePopover = (event) => {

      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target)
      ) {
        setShowReasonsPopover(false);
      }

    };

    document.addEventListener(
      "mousedown",
      closePopover
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        closePopover
      );
    };

  }, []);

  return (

    <div className="dashboard-container">

      <Header
        selectedDateISO={selectedDateISO}
        selectedDateObj={fromISODate(selectedDateISO)}
        formatDateLabel={formatDateLabel}
        shiftDate={shiftDate}
        setSelectedDateISO={setSelectedDateISO}
      />

      <div className="kpi-grid">

        <KpiCard
          label="Total Produced"
          value={formatIndian(data.totalProduced)}
          sub="Units Today"
        />

        <KpiCard
          label="Passed"
          value={formatIndian(data.passed)}
          valueClassName="text-success"
          sub={`${data.efficiency.toFixed(1)}% Efficiency`}
          subClassName="text-success"
        />

        <KpiCard
          label="Rejected"
          value={formatIndian(data.rejected)}
          valueClassName="text-danger"
          sub={`${data.rejectRate.toFixed(2)}% Reject Rate`}
        />

        <KpiCard
          label="Scrap Cost"
          value={`₹${formatIndian(data.scrapCost)}`}
          valueClassName="text-warning"
          sub={`₹${data.costPerUnit} / Unit`}
        />

      </div>

      <div className="process-grid">

        {data.processHealth.map((item) => (

          <ProcessHealthCard
            key={item.name}
            name={item.name}
            pct={item.pct}
            rejected={item.rejected}
            status={item.status}
          />

        ))}

      </div>
            <div className="charts-grid">

        <ProcessChart
          data={data.processHealth}
        />

        <PieChartCard
          data={data.topRejectionReasons}
        />

      </div>

      <TrendChart
        data={data.dailyTrend}
      />

      <BatchTable
        records={filteredRecords}
        totalRecords={data.totalRecords}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortConfig={sortConfig}
        handleSort={handleSort}
      />

    </div>

  );

};

export default Dashboard;