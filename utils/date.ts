import { format, isWithinInterval, subDays } from 'date-fns';

/**
 * Format date for transaction display
 * - For last week: display day name (e.g., "Yesterday", "Tuesday")
 * - For older entries: display date (e.g., "10/1/22")
 */
export function formatTransactionDate(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  const sevenDaysAgo = subDays(today, 7);

  // Check if within last week
  if (isWithinInterval(date, { start: sevenDaysAgo, end: today })) {
    const diffDays = Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else {
      // Return day name (e.g., "Tuesday")
      return format(date, 'EEEE');
    }
  }

  // For older entries, return formatted date
  return format(date, 'M/d/yy');
}
