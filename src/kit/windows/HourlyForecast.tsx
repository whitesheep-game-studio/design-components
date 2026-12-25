import { HourlyForecast } from '../common/Weather';

/** 시간별 날씨(Hourly forecast)의 windows 예제. 동작은 common/Weather.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HourlyForecast thumb={thumb} />;
}
