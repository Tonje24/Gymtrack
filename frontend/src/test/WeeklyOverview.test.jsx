// Tests for the weekly overview component
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import WeeklyOverview from '../WeeklyOverview'

const weeks = [
  { weekStart: '2026-11-09', days: 0, exercises: 0 },
  { weekStart: '2026-11-16', days: 2, exercises: 5 },
  { weekStart: '2026-11-23', days: 1, exercises: 1 },
  { weekStart: '2026-11-30', days: 3, exercises: 8 }
]

describe('WeeklyOverview', () => {
  afterEach(() => cleanup())

  it('shows nothing when there is no data', () => {
    const { container } = render(<WeeklyOverview weeks={[]} />)
    expect(container.innerHTML).toBe('')
  })

  it('shows one row per week with labels', () => {
    render(<WeeklyOverview weeks={weeks} />)
    expect(screen.getByText('This week')).toBeTruthy()
    expect(screen.getByText('Last week')).toBeTruthy()
    expect(screen.getByText('3 weeks ago')).toBeTruthy()
  })

  it('shows training days and exercises', () => {
    render(<WeeklyOverview weeks={weeks} />)
    expect(screen.getByText('3 days · 8 exercises')).toBeTruthy()
    expect(screen.getByText('1 day · 1 exercise')).toBeTruthy()
  })
})
