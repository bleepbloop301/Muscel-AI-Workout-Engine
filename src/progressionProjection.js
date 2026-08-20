export function epleyOneRepMax(weight, reps) {
  return Number((weight * (1 + reps / 30)).toFixed(1));
}

export function roundToNearestFive(weight) {
  return Math.max(5, Math.round(weight / 5) * 5);
}

function daysBetween(a, b) {
  return Math.max(1, Math.round((new Date(b) - new Date(a)) / 86400000));
}

function addDays(iso, days) {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function expectedIndependentGoalDate(logs) {
  const dates = [...new Set(logs.map(log => log.date.slice(0, 10)))].sort();
  if (!dates.length) return new Date().toISOString().slice(0, 10);
  if (dates.length === 1) return addDays(dates[0], 3);

  const gaps = dates.slice(1).map((date, i) => daysBetween(dates[i], date));
  const alpha = 0.45;
  const emaGap = gaps.reduce((ema, gap) => ema == null ? gap : alpha * gap + (1 - alpha) * ema, null);
  return addDays(dates[dates.length - 1], Math.max(1, Math.round(emaGap ?? 3)));
}

export function buildProjection(logs, { goalDate } = {}) {
  if (!logs.length) return { projection: [], goals: null };

  const daily = new Map();
  for (const log of logs) {
    const date = log.date.slice(0, 10);
    const oneRm = epleyOneRepMax(log.weight, log.reps);
    const row = daily.get(date) ?? { sum: 0, count: 0 };
    row.sum += oneRm;
    row.count += 1;
    daily.set(date, row);
  }

  const points = [...daily.entries()]
    .map(([date, row]) => ({ date, avg1rm: row.sum / row.count }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const first = points[0];
  const last = points[points.length - 1];
  const elapsedDays = Math.max(1, daysBetween(first.date, last.date));
  const slopePerDay = points.length > 1 ? (last.avg1rm - first.avg1rm) / elapsedDays : 0.35;
  const dampedSlope = Math.max(-0.15, Math.min(0.65, slopePerDay));
  const variancePct = 0.08;
  const projection = [];

  for (let i = 0; i <= 30; i += 3) {
    const date = addDays(last.date, i);
    const realistic = Math.max(1, last.avg1rm + dampedSlope * i);
    projection.push({
      date,
      conservative: Number((realistic * (1 - variancePct)).toFixed(1)),
      realistic: Number(realistic.toFixed(1)),
      reach: Number((realistic * (1 + variancePct)).toFixed(1))
    });
  }

  const targetDate = goalDate ?? expectedIndependentGoalDate(logs);
  const nearest = projection.reduce((best, row) => {
    return Math.abs(new Date(row.date) - new Date(targetDate)) < Math.abs(new Date(best.date) - new Date(targetDate)) ? row : best;
  }, projection[0]);

  const goals = Object.fromEntries(["conservative", "realistic", "reach"].map(tier => {
    const target1rm = nearest[tier];
    let best = { weight: 5, reps: 1, error: Infinity };
    for (let reps = 3; reps <= 20; reps++) {
      const rawWeight = target1rm / (1 + reps / 30);
      const weight = roundToNearestFive(rawWeight);
      const implied = epleyOneRepMax(weight, reps);
      const error = Math.abs(implied - target1rm);
      if (error < best.error) best = { weight, reps, error };
    }
    return [tier, { weight: best.weight, reps: best.reps }];
  }));

  return { projection, goalDate: targetDate, goals };
}
