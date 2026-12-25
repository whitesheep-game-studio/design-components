import { SunMoon } from '../common/Weather';

/** 해와 달(Sun and moon)의 windows 예제. 동작은 common/Weather.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SunMoon thumb={thumb} />;
}
