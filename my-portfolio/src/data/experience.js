/*
 * Full-time work started at QTrams in July 2025 and has been continuous
 * since (QTrams, then Tejoma). The Infoz internship and the Teks Academy
 * apprenticeship are not counted.
 */
const CAREER_START = { year: 2025, month: 7 };

/**
 * Years of full-time experience, rounded down to the nearest half year,
 * as shown in the stats: "1.5+", "2+", "2.5+" ...
 * Months are counted the way LinkedIn does (start and current month both count).
 */
export function yearsOfExperience(today = new Date()) {
  const months =
    (today.getFullYear() - CAREER_START.year) * 12 +
    (today.getMonth() + 1 - CAREER_START.month) +
    1;
  const years = Math.floor(months / 6) / 2;
  return `${years}+`;
}
