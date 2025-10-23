import { differenceInDays } from 'date-fns';

/**
 * Calculate daily points based on the current day of the season
 * Rules:
 * - Day 1 of season: 2 points
 * - Day 2 of season: 3 points
 * - Day 3+: 100% of previous day + 60% of day before previous
 * - Round total; if >1000, display in "K" format (e.g., 28745 becomes 29K)
 */
export function calculateDailyPoints(seasonStartDate: string): string {
  const startDate = new Date(seasonStartDate);
  const today = new Date();
  const dayOfSeason = differenceInDays(today, startDate) + 1;

  let points: number;

  if (dayOfSeason === 1) {
    points = 2;
  } else if (dayOfSeason === 2) {
    points = 3;
  } else {
    // Calculate points for each day from day 3 onwards
    let prevPrevPoints = 2; // Day 1
    let prevPoints = 3; // Day 2

    for (let day = 3; day <= dayOfSeason; day++) {
      const currentPoints = prevPoints + (prevPrevPoints * 0.6);
      prevPrevPoints = prevPoints;
      prevPoints = currentPoints;
    }

    points = prevPoints;
  }

  // Round the points
  const roundedPoints = Math.round(points);

  // Format if > 1000
  if (roundedPoints > 1000) {
    const pointsInK = Math.round(roundedPoints / 1000);
    return `${pointsInK}K`;
  }

  return roundedPoints.toString();
}

/**
 * Get the day of season (1-indexed)
 */
export function getDayOfSeason(seasonStartDate: string): number {
  const startDate = new Date(seasonStartDate);
  const today = new Date();
  return differenceInDays(today, startDate) + 1;
}
