// Tests for the weekly overview calculation and endpoint
delete process.env.DATABASE_URL;
const request = require('supertest');
const app = require('../app');
const db = require('../db');
const { weekStart, weeklyOverview } = require('../stats');

describe('weekStart', () => {
  test('returns the Monday of the week', () => {
    // 2026-12-03 is a Thursday, so the week starts on Monday 2026-11-30
    expect(weekStart('2026-12-03')).toBe('2026-11-30');
  });

  test('keeps a Monday as it is', () => {
    expect(weekStart('2026-11-30')).toBe('2026-11-30');
  });

  test('puts a Sunday in the week before', () => {
    expect(weekStart('2026-12-06')).toBe('2026-11-30');
  });
});

describe('weeklyOverview', () => {
  const today = '2026-12-03';

  test('returns 4 weeks with zero when there are no workouts', () => {
    const result = weeklyOverview([], 4, today);
    expect(result.map((w) => w.weekStart)).toEqual(['2026-11-09', '2026-11-16', '2026-11-23', '2026-11-30']);
    expect(result.every((w) => w.days === 0 && w.exercises === 0)).toBe(true);
  });

  test('counts training days and exercises per week', () => {
    const workouts = [
      { date: '2026-12-01', exercise: 'Squat' },
      { date: '2026-12-01', exercise: 'Bench' },
      { date: '2026-12-03', exercise: 'Deadlift' },
      { date: '2026-11-24', exercise: 'Squat' }
    ];
    const result = weeklyOverview(workouts, 4, today);
    expect(result[3]).toEqual({ weekStart: '2026-11-30', days: 2, exercises: 3 });
    expect(result[2]).toEqual({ weekStart: '2026-11-23', days: 1, exercises: 1 });
  });

  test('ignores workouts older than 4 weeks', () => {
    const result = weeklyOverview([{ date: '2026-10-01' }], 4, today);
    expect(result.every((w) => w.exercises === 0)).toBe(true);
  });
});

describe('GET /api/stats/weekly', () => {
  beforeEach(() => db.reset());

  test('returns 4 weeks', async () => {
    const res = await request(app).get('/api/stats/weekly');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(4);
  });

  test('counts a workout added today in the current week', async () => {
    const todayStr = new Date().toISOString().slice(0, 10);
    await request(app)
      .post('/api/workouts')
      .send({ exercise: 'Squat', sets: 3, reps: 8, weight: 60, date: todayStr });
    const res = await request(app).get('/api/stats/weekly');
    expect(res.body[3]).toMatchObject({ days: 1, exercises: 1 });
  });
});
