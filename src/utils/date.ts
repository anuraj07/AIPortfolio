export interface YearMonth {
  year: number;
  month: number; // 1-12 (1 = Jan, 12 = Dec)
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const getCurrentYearMonth = (): YearMonth => {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
  };
};

const formatYearMonth = ({ year, month }: YearMonth): string => {
  const label = MONTH_NAMES[Math.min(Math.max(month, 1), 12) - 1];
  return `${label} ${year}`;
};

export const formatDateRange = (start: YearMonth, end?: YearMonth): string => {
  return `${formatYearMonth(start)} - ${end ? formatYearMonth(end) : 'Present'}`;
};

export const getInclusiveMonths = (start: YearMonth, end?: YearMonth): number => {
  const target = end ?? getCurrentYearMonth();
  return Math.max(1, (target.year - start.year) * 12 + (target.month - start.month) + 1);
};

export const formatDuration = (start: YearMonth, end?: YearMonth): string => {
  const totalMonths = getInclusiveMonths(start, end);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];

  if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} mo${months > 1 ? 's' : ''}`);

  return parts.join(' ');
};

export const formatYearsExperience = (start: YearMonth): string => {
  const now = getCurrentYearMonth();
  const completedMonths = Math.max(0, (now.year - start.year) * 12 + (now.month - start.month));
  const years = Math.floor(completedMonths / 12);
  return `${years}+`;
};
