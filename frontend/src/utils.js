// Small helper functions used by the GymTrack frontend.
// They are kept in their own file so they are easy to test.

// Returns an error message if a field is missing, or an empty string if the form is OK
export function validateWorkoutForm(form) {
  if (!form.exercise || form.exercise.trim() === '') return 'Please fill in all fields.'
  if (form.sets === '' || form.reps === '' || form.weight === '' || !form.date) {
    return 'Please fill in all fields.'
  }
  if (Number(form.sets) < 1 || Number(form.reps) < 1) return 'Sets and reps must be at least 1.'
  if (Number(form.weight) < 0) return 'Weight cannot be negative.'
  return ''
}

// Formats a workout as "3 x 8 @ 60 kg"
export function formatWorkout(workout) {
  return `${workout.sets} x ${workout.reps} @ ${workout.weight} kg`
}

// Label for a week in the weekly overview, where the last week is the current one
export function weekLabel(index, total) {
  const weeksAgo = total - 1 - index
  if (weeksAgo === 0) return 'This week'
  if (weeksAgo === 1) return 'Last week'
  return `${weeksAgo} weeks ago`
}

// Today's date as 'YYYY-MM-DD' in the user's own time zone.
// toISOString() uses UTC, which gave tomorrow's date in the evening in Chicago.
export function todayLocal(now = new Date()) {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
