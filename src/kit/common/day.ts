const WEEK = '일월화수목금토';

/** '2026-12-24'처럼 쓴 날에서 n일 뒤를 같은 꼴로 돌려준다. */
export function ymd(day: string, plus = 0): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + plus)).toISOString().slice(0, 10);
}

/** '2026-12-24'를 '12월 24일 목요일'로 쓴다. short 이면 요일을 뺀다. */
export function dayText(day: string, short = false): string {
  const [, m, d] = day.split('-').map(Number);
  return `${m}월 ${d}일${short ? '' : ` ${WEEK[weekday(day)]}요일`}`;
}

/** 일요일은 0, 토요일은 6 */
export const weekday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay();

/** a에서 b까지 며칠인지 센다. */
export const daysTo = (a: string, b: string) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
