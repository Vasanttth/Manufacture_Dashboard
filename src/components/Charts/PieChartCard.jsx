import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import "./Charts.css";

const PieChartCard = ({ data }) => {
  return (
    <div className="chart-card">

      <div className="chart-header">
        <h3>Top Rejection Reasons</h3>
      </div>

      <div className="chart-body">

        <ResponsiveContainer width="100%" height={240}>

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
            >
              {data.map((item) => (
                <Cell
                  key={item.name}
                  fill={item.color}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [
                `${value}%`,
                name,
              ]}
            />

          </PieChart>

        </ResponsiveContainer>

      </div>

      <div className="pie-legend">

        {data.map((item) => (

          <div
            className="legend-item"
            key={item.name}
          >

            <span
              className="legend-color"
              style={{
                backgroundColor: item.color,
              }}
            />

            <span className="legend-name">
              {item.name}
            </span>

            <span className="legend-value">
              {item.value}%
            </span>

          </div>

        ))}

      </div>

    </div>
  );
};

export default PieChartCard;