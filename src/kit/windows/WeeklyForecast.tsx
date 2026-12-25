import { WeeklyForecast } from '../common/Weather';

/** 한 주 날씨(Weekly forecast)의 windows 예제. 동작은 common/Weather.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeeklyForecast thumb={thumb} />;
}
