// Calculates the weekly overview for GymTrack.
// A week starts on Monday. Dates are handled as 'YYYY-MM-DD' strings in UTC.

// Returns the Monday of the week that a date belongs to
function weekStart(dateStr) {
  const date = new Date(`${dateStr}T00:00:00Z`);
  const daysSinceMonday = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - daysSinceMonday);
  return date.toISOString().slice(0, 10);
}

// Returns one entry per week for the last `weeks` weeks, oldest first.
// days = how many different days you trained, exercises = how many workouts you logged
function weeklyOverview(workouts, weeks = 4, today = new Date().toISOString().slice(0, 10)) {
  const currentWeek = weekStart(today);
  const result = [];

  for (let i = weeks - 1; i >= 0; i--) {
    const date = new Date(`${currentWeek}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() - 7 * i);
    result.push({ weekStart: date.toISOString().slice(0, 10), days: 0, exercises: 0 });
  }

  const byWeek = Object.fromEntries(result.map((week) => [week.weekStart, { week, dates: new Set() }]));

  for (const workout of workouts) {
    const entry = byWeek[weekStart(workout.date)];
    if (entry) {
      entry.week.exercises += 1;
      entry.dates.add(workout.date);
      entry.week.days = entry.dates.size;
    }
  }

  return result;
}

module.exports = { weekStart, weeklyOverview };
