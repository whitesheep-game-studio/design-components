import { WeatherNow } from '../common/Weather';

/** 지금 날씨(Weather now)의 windows 예제. 동작은 common/Weather.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeatherNow thumb={thumb} />;
}
