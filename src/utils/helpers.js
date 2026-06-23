// ==========================================
// Date Helpers
// ==========================================

export const WEEKDAY_SHORT = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

export const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");

  return `${y}-${m}-${d}`;
}

export function fromISODate(dateString) {
  const [y, m, d] = dateString.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDateLabel(date) {
  return `${WEEKDAY_SHORT[date.getDay()]}, ${date.getDate()} ${
    MONTH_SHORT[date.getMonth()]
  }, ${date.getFullYear()}`;
}

// ==========================================
// Number Helpers
// ==========================================

// Indian Number Format
// Example:
// 204058 => 2,04,058

export function formatIndian(number) {
  const str = Math.round(number).toString();

  if (str.length <= 3) return str;

  const lastThree = str.slice(-3);
  const remaining = str.slice(0, -3);

  return (
    remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ",") +
    "," +
    lastThree
  );
}

// ==========================================
// Random Generator
// ==========================================

// Converts string into deterministic hash
export function hashStr(str) {
  let hash = 0;

  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }

  return hash;
}

// Deterministic random generator
export function mulberry32(seed) {
  let a = seed;

  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;

    let t = Math.imul(a ^ (a >>> 15), 1 | a);

    t =
      (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^
      t;

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ==========================================
// Status Helper
// ==========================================

export function statusForPct(percent) {
  if (percent >= 7) {
    return {
      label: "High",
      className: "status-high",
    };
  }

  if (percent >= 5) {
    return {
      label: "Watch",
      className: "status-watch",
    };
  }

  return {
    label: "Good",
    className: "status-good",
  };
}