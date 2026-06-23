import {
  PROCESSES,
  MACHINES,
  REASONS,
  MATERIALS,
  REASON_COLORS,
} from "./constants";

import {
  hashStr,
  mulberry32,
  toISODate,
  fromISODate,
  statusForPct,
  WEEKDAY_SHORT,
} from "../utils/helpers";

export function generateDataForDate(dateISO) {
  const rng = mulberry32(hashStr(dateISO) >>> 0 || 1);

  const randInt = (min, max) =>
    Math.floor(rng() * (max - min + 1)) + min;

  const randFloat = (min, max) =>
    rng() * (max - min) + min;

  const pick = (array) =>
    array[Math.floor(rng() * array.length)];

  // ==========================================
  // KPI DATA
  // ==========================================

  const totalProduced = randInt(10500, 13500);

  const rejectRate = randFloat(4.2, 8.9);

  const rejected = Math.round(
    (totalProduced * rejectRate) / 100
  );

  const passed = totalProduced - rejected;

  const efficiency =
    (passed / totalProduced) * 100;

  const costPerUnit = randInt(220, 295);

  const scrapCost =
    rejected * costPerUnit;

  // ==========================================
  // Process Health
  // ==========================================

  const weights = PROCESSES.map(() => rng() + 0.35);

  const weightSum = weights.reduce(
    (a, b) => a + b,
    0
  );

  let allocated = 0;

  const processHealth = PROCESSES.map(
    (process, index) => {
      let rejectedCount;

      if (index === PROCESSES.length - 1) {
        rejectedCount = Math.max(
          1,
          rejected - allocated
        );
      } else {
        rejectedCount = Math.max(
          1,
          Math.round(
            (weights[index] / weightSum) *
              rejected
          )
        );

        allocated += rejectedCount;
      }

      const input = Math.round(
        (totalProduced /
          PROCESSES.length) *
          randFloat(0.82, 1.18)
      );

      const pct =
        (rejectedCount / input) * 100;

      return {
        name: process,
        rejected: rejectedCount,
        pct,
        status: statusForPct(pct),
      };
    }
  );

  // ==========================================
  // Pie Chart
  // ==========================================

  const reasonNames =
    Object.keys(REASON_COLORS);

  const reasonWeights =
    reasonNames.map(() => rng() + 0.3);

  const reasonSum =
    reasonWeights.reduce(
      (a, b) => a + b,
      0
    );

  let allocatedReasons = 0;

  const topRejectionReasons =
    reasonNames.map((name, index) => {
      let value;

      if (
        index ===
        reasonNames.length - 1
      ) {
        value = Math.max(
          1,
          100 - allocatedReasons
        );
      } else {
        value = Math.max(
          1,
          Math.round(
            (reasonWeights[index] /
              reasonSum) *
              100
          )
        );

        allocatedReasons += value;
      }

      return {
        name,
        value,
        color: REASON_COLORS[name],
      };
    });

  // ==========================================
  // Trend Chart
  // ==========================================

  const selectedDate =
    fromISODate(dateISO);

  const dailyTrend = [];

  for (let i = 6; i >= 0; i--) {
    const day = new Date(selectedDate);

    day.setDate(day.getDate() - i);

    const dayRandom =
      mulberry32(
        hashStr(toISODate(day)) >>> 0 || 1
      );

    dailyTrend.push({
      day: WEEKDAY_SHORT[day.getDay()],
      date: toISODate(day),
      produced: Math.floor(
        dayRandom() * (3450 - 2700) + 2700
      ),
      rejected: Math.floor(
        dayRandom() * (320 - 140) + 140
      ),
      isSelected:
        toISODate(day) === dateISO,
    });
  }

  // ==========================================
  // Batch Table
  // ==========================================

  const totalRecords =
    randInt(72, 118);

  const batchRecords = [];

  const baseBatch =
    1000 +
    (Math.abs(hashStr(dateISO)) % 500);

  for (
    let i = 0;
    i < Math.min(totalRecords, 60);
    i++
  ) {
    const process =
      pick(PROCESSES);

    const machine =
      pick(MACHINES[process]);

    const material =
      pick(MATERIALS);

    const input =
      randInt(50, 220);

    const hasReject =
      rng() < 0.85;

    const rejectedUnits =
      hasReject
        ? Math.max(
            1,
            Math.round(
              input *
                randFloat(
                  0.01,
                  0.22
                )
            )
          )
        : 0;

    const rejPct =
      input > 0
        ? (rejectedUnits /
            input) *
          100
        : 0;

    const reason =
      rejectedUnits > 0
        ? pick(REASONS[process])
        : "—";

    batchRecords.push({
      id: `BT-${baseBatch + i}`,
      material,
      process,
      machine,
      input,
      rejected: rejectedUnits,
      rejPct,
      reason,
    });
  }

  // ==========================================
  // Return Dashboard Data
  // ==========================================

  return {
    totalProduced,
    passed,
    rejected,
    rejectRate,
    efficiency,
    costPerUnit,
    scrapCost,
    processHealth,
    topRejectionReasons,
    dailyTrend,
    batchRecords,
    totalRecords,
  };
}