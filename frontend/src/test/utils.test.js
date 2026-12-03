// Tests for the helper functions in utils.js
import { describe, it, expect } from 'vitest'
import { formatWorkout, todayLocal, validateWorkoutForm, weekLabel } from '../utils'

const validForm = { exercise: 'Squat', sets: '3', reps: '8', weight: '60', date: '2026-12-03' }

describe('validateWorkoutForm', () => {
  it('accepts a complete workout', () => {
    expect(validateWorkoutForm(validForm)).toBe('')
  })

  it('rejects a missing exercise', () => {
    expect(validateWorkoutForm({ ...validForm, exercise: '  ' })).toBe('Please fill in all fields.')
  })

  it('rejects an empty weight', () => {
    expect(validateWorkoutForm({ ...validForm, weight: '' })).toBe('Please fill in all fields.')
  })

  it('accepts a weight of 0 for bodyweight exercises', () => {
    expect(validateWorkoutForm({ ...validForm, weight: '0' })).toBe('')
  })

  it('rejects 0 sets', () => {
    expect(validateWorkoutForm({ ...validForm, sets: '0' })).toBe('Sets and reps must be at least 1.')
  })

  it('rejects a negative weight', () => {
    expect(validateWorkoutForm({ ...validForm, weight: '-5' })).toBe('Weight cannot be negative.')
  })
})

describe('formatWorkout', () => {
  it('formats sets, reps and weight', () => {
    expect(formatWorkout({ sets: 3, reps: 8, weight: 60 })).toBe('3 x 8 @ 60 kg')
  })
})

describe('weekLabel', () => {
  it('labels the last week as this week', () => {
    expect(weekLabel(3, 4)).toBe('This week')
  })

  it('labels the week before as last week', () => {
    expect(weekLabel(2, 4)).toBe('Last week')
  })

  it('labels older weeks with a number', () => {
    expect(weekLabel(0, 4)).toBe('3 weeks ago')
  })
})

describe('todayLocal', () => {
  it('uses the local date and not UTC', () => {
    // 9 PM on Dec 3 in local time should still be Dec 3
    expect(todayLocal(new Date(2026, 11, 3, 21, 0))).toBe('2026-12-03')
  })

  it('adds leading zeros', () => {
    expect(todayLocal(new Date(2026, 0, 5, 9, 0))).toBe('2026-01-05')
  })
})
