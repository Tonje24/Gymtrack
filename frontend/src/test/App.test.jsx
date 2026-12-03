// Tests for the main GymTrack page. The backend is replaced with a fake fetch.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from '../App'

const sampleWorkouts = [
  { id: 1, exercise: 'Squat', sets: 3, reps: 8, weight: 60, date: '2026-12-01' }
]

function mockFetch(workouts) {
  vi.stubGlobal(
    'fetch',
    vi.fn((url) =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(url.includes('/api/workouts') ? workouts : [])
      })
    )
  )
}

describe('App', () => {
  beforeEach(() => vi.restoreAllMocks())
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('shows a friendly message when there are no workouts', async () => {
    mockFetch([])
    render(<App />)
    expect(await screen.findByText('No workouts yet. Add your first one above!')).toBeTruthy()
  })

  it('shows workouts from the API', async () => {
    mockFetch(sampleWorkouts)
    render(<App />)
    expect(await screen.findByText('Squat')).toBeTruthy()
    expect(screen.getByText('3 x 8 @ 60 kg')).toBeTruthy()
  })

  it('shows an error when the form is empty', async () => {
    mockFetch([])
    render(<App />)
    await screen.findByText('No workouts yet. Add your first one above!')
    fireEvent.click(screen.getByText('Save workout'))
    expect(await screen.findByText('Please fill in all fields.')).toBeTruthy()
  })

  it('shows an error when the backend is down', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('Network error'))))
    render(<App />)
    expect(await screen.findByText('Could not load workouts. Is the backend running?')).toBeTruthy()
  })
})
