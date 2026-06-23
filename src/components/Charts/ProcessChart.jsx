import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import "./Charts.css";

const ProcessChart = ({ data }) => {
  return (
    <div className="chart-card chart-large">

      <div className="chart-header">
        <h3>Rejections by Process</h3>
      </div>

      <div className="chart-body">

        <ResponsiveContainer width="100%" height={300}>

          <BarChart
            data={data}
            layout="vertical"
            margin={{
              top: 5,
              right: 20,
              left: 10,
              bottom: 5,
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
            />

            <XAxis
              type="number"
              tick={{ fontSize: 12 }}
            />

            <YAxis
              type="category"
              dataKey="name"
              width={100}
              tick={{ fontSize: 12 }}
            />

            <Tooltip
              formatter={(value) => [
                `${value} Rejected`,
                "",
              ]}
            />

            <Bar
              dataKey="rejected"
              fill="#f87171"
              radius={[0, 5, 5, 0]}
              barSize={20}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default ProcessChart;