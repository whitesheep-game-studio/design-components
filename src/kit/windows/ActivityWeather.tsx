import { ActivityWeather } from '../common/Weather';

/** 하기 좋은 때(Activity weather)의 windows 예제. 동작은 common/Weather.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ActivityWeather thumb={thumb} />;
}
